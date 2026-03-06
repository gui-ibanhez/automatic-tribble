import { useState } from "react";
import { Copy, Check, ChevronDown, ChevronUp, Info } from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";

const C = {
  deepPurple: "#660099",
  violet:     "#BD4AFF",
  eggplant:   "#380054",
  crimson:    "#CC3D70",
  limeGreen:  "#82D400",
  amber:      "#FFB84C",
  orange:     "#FF9900",
  lavender:   "#B675CB",
  midnight:   "#1E0A40",
};

// ── O código DAX completo ─────────────────────────────────────────────
const FULL_DAX = `Tabela_HTML =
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
   CSS
----------------------------------------- */
VAR CSS =
"
<style>
* { box-sizing: border-box; }
body { margin: 0; }
table {
    font-family: 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    border-collapse: collapse;
    width: 100%;
}

/* Cabeçalho roxo escuro */
thead tr {
    background: #380054;
}
th {
    padding: 8px 4px;
    text-align: center;
    font-weight: 700;
    font-size: 10px;
    color: #B675CB;
    text-transform: uppercase;
    letter-spacing: .4px;
    border-bottom: 2px solid #660099;
    white-space: nowrap;
}
th.col-intervalo {
    text-align: left;
    padding-left: 12px;
    border-right: 2px solid #660099;
    min-width: 70px;
}

/* Células */
td {
    padding: 4px 4px;
    text-align: center;
    border-bottom: 1px solid #F5F0FA;
}
td.col-intervalo {
    text-align: left;
    padding-left: 10px;
    font-weight: 700;
    color: #380054;
    font-family: monospace;
    border-right: 2px solid #66009920;
    white-space: nowrap;
}
td.col-total {
    border-left: 2px solid #EDE8F5;
    font-weight: 700;
}
td.col-abn { color: #666; font-weight: 600; }

/* Linhas normal vs crítica */
tr.normal  {
    background: #ffffff;
    border-left: 3px solid transparent;
}
tr.normal:nth-child(even) {
    background: #FAFAFA;
}
tr.critico {
    background: #EB3C7D12 !important;
    border-left: 3px solid #CC3D70;
}

/* Dot de status no intervalo */
.dot {
    display: inline-block;
    width: 7px; height: 7px;
    border-radius: 50%;
    margin-right: 5px;
    vertical-align: middle;
    flex-shrink: 0;
}

/* Badge CRÍTICO */
.badge {
    display: inline-block;
    background: #CC3D70;
    color: #fff;
    font-size: 8px;
    font-weight: 800;
    padding: 1px 4px;
    border-radius: 3px;
    margin-left: 5px;
    vertical-align: middle;
}

/* Barra de progresso */
.bar-wrap {
    width: 100%;
    height: 5px;
    background: #EEEEEE;
    border-radius: 4px;
    margin-top: 2px;
    overflow: hidden;
}
.bar {
    height: 100%;
    border-radius: 4px;
}

/* === CORES DA PALETA VIVO — 15 cores oficiais === */

/* Barra */
.oc-lime       { background: #82D400; }
.oc-sage       { background: #B2D682; }
.oc-amber      { background: #FFB84C; }
.oc-orange     { background: #FF9900; }
.oc-deeporange { background: #EB3C7D; }
.oc-crimson    { background: #CC3D70; }
.oc-darkred    { background: #660099; }
.oc-extreme    { background: #380054; }

/* Texto colorido */
.tx-lime       { color: #82D400; font-weight: 700; }
.tx-sage       { color: #5a8040; font-weight: 700; }
.tx-amber      { color: #a07000; font-weight: 700; }
.tx-orange     { color: #FF9900; font-weight: 700; }
.tx-deeporange { color: #EB3C7D; font-weight: 700; }
.tx-crimson    { color: #CC3D70; font-weight: 700; }
.tx-darkred    { color: #660099; font-weight: 700; }
.tx-extreme    { color: #380054; font-weight: 700; }

/* Circulo OFE */
.ofe-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px; height: 22px;
    border-radius: 50%;
    background: #BD4AFF;
    color: #fff;
    font-size: 10px;
    font-weight: 800;
}
</style>
"

/* -----------------------------------------
   CORPO
----------------------------------------- */
VAR Corpo =
    CONCATENATEX(
        Intervalos,
        VAR Horario = [time]

        /* ── Total de ocupação do intervalo ── */
        VAR TotalNum =
            CALCULATE(
                [% taxa_ocupação_matriz],
                REMOVEFILTERS('f_fte_equipe_intervalo'[matricula]),
                'dim_intervalo'[time] = Horario
            )

        /* ── Classe de cor do Total (escala progressiva) ── */
        VAR TotalCor =
            SWITCH(
                TRUE(),
                ISBLANK(TotalNum),   "oc-sage",
                TotalNum = 0,        "oc-lime",
                TotalNum <= 0.40,    "oc-sage",
                TotalNum <= 0.79,    "oc-amber",
                TotalNum <= 0.84,    "oc-orange",
                TotalNum <= 0.89,    "oc-deeporange",
                TotalNum <= 0.94,    "oc-crimson",
                TotalNum <= 0.97,    "oc-darkred",
                                     "oc-extreme"
            )

        VAR TotalTxt = SUBSTITUTE(TotalCor, "oc-", "tx-")

        /* ── % ABN ── */
        VAR AbnNum =
            CALCULATE(
                [% abn matriz],
                REMOVEFILTERS('f_fte_equipe_intervalo'[matricula]),
                'dim_intervalo'[time] = Horario
            )

        /* ── Destaque de linha crítica (>= 80%) ── */
        VAR IsCritico   = NOT ISBLANK(TotalNum) && TotalNum >= 0.80
        VAR ClasseLinha = IF(IsCritico, "critico", "normal")
        VAR DotCor      = IF(IsCritico, "#B5154F", "transparent")

        /* ── Linha HTML ── */
        VAR Linha =
            "<tr class='" & ClasseLinha & "'>" &

            /* Coluna Intervalo com dot + badge */
            "<td class='col-intervalo'>" &
                "<span class='dot' style='background:" & DotCor & "'></span>" &
                "<b>" & Horario & "</b>" &
                IF(IsCritico, "<span class='badge'>CRÍTICO</span>", "") &
            "</td>" &

            /* ── Colunas de Matrículas ── */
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

                VAR CorTxt = SUBSTITUTE(CorOcup, "oc-", "tx-")

                RETURN
                    IF(
                        ISBLANK(ValorNum),
                        "<td></td>",
                        "<td>" &
                            "<span class='" & CorTxt & "'>" & ValorTxt & "</span>" &
                            "<br><div class='bar-wrap'>" &
                                "<div class='bar " & CorOcup & "' style='width:" &
                                    FORMAT(ValorNum * 100, "0") & "%'></div>" &
                            "</div>" &
                        "</td>"
                    ),
                ""
            )

            /* ── % Ocp Total ── */
            & "<td class='col-total'>" &
                "<span class='" & TotalTxt & "'>" &
                    FORMAT(TotalNum, "0.0%") &
                "</span>" &
                "<br><div class='bar-wrap'>" &
                    "<div class='bar " & TotalCor & "' style='width:" &
                        FORMAT(TotalNum * 100, "0") & "%'></div>" &
                "</div>" &
            "</td>"

            /* ── % Abn ── */
            & "<td class='col-abn'>" &
                FORMAT(AbnNum, "0.0%") &
            "</td>"

            /* ── Ofe ── */
            & "<td>" &
                IF(
                    ISBLANK(CALCULATE([ofe], 'dim_intervalo'[time] = Horario)),
                    "—",
                    "<span class='ofe-badge'>" &
                        FORMAT(CALCULATE([ofe], 'dim_intervalo'[time] = Horario), "0") &
                    "</span>"
                ) &
            "</td>"

            /* ── TMA ── */
            & "<td style='font-family:monospace;color:#2A0852;font-weight:600'>" &
                FORMAT(
                    CALCULATE([tma (hh:mm)], 'dim_intervalo'[time] = Horario),
                    "00\\:00"
                ) &
            "</td>"

            /* ── TME ── */
            & "<td style='font-family:monospace;color:#666'>" &
                FORMAT(
                    CALCULATE([tme (hh:mm)], 'dim_intervalo'[time] = Horario),
                    "00\\:00"
                ) &
            "</td>" &

            "</tr>",
        ""
    )

/* -----------------------------------------
   CABEÇALHO
----------------------------------------- */
VAR Cabecalho =
"<tr>
    <th class='col-intervalo'>Intervalo</th>" &
    CONCATENATEX(Matriculas, "<th>" & [matricula] & "</th>", "") &
"   <th>% Ocp Total</th>
    <th>% Abn</th>
    <th>Ofe</th>
    <th>TMA</th>
    <th>TME</th>
</tr>"

/* -----------------------------------------
   RETORNO FINAL
----------------------------------------- */
RETURN
CSS & "<table><thead>" & Cabecalho & "</thead><tbody>" & Corpo & "</tbody></table>"`;

// ── What changed, used for the diff markers ───────────────────────────
const changes = [
  { color: "#B5154F", icon: "🔴", text: "Lógica SWITCH corrigida — thresholds crescentes, 0% = lime, 80%+ escurece progressivamente" },
  { color: "#FF8800", icon: "🎨", text: "Paleta CSS trocada — 8 classes .oc-* e .tx-* com as cores exatas da Vivo" },
  { color: "#9B59B6", icon: "⚫", text: "Linha crítica — VAR IsCritico, class='critico', fundo #FFF0F3, borda lateral #B5154F" },
  { color: "#7DC800", icon: "🔵", text: "Dot colorido antes do horário + badge CRÍTICO nas linhas ≥ 80%" },
  { color: "#FFC107", icon: "✍️", text: "Texto das células colorido (.tx-*) — mesma cor da barra, não mais preto padrão" },
  { color: "#C8A0D8", icon: "🟣", text: "Header roxo escuro (#2A0852) com texto lavanda e borda inferior #6B1FA2" },
  { color: "#6B1FA2", icon: "⭕", text: "Ofe agora exibe círculo roxo (#9B59B6) igual ao dashboard" },
  { color: "#90C88A", icon: "✅", text: "Estrutura mantida — mesmas tabelas, medidas e campos do código original" },
];

export function FinalCode() {
  const [copied, setCopied] = useState(false);
  const [showChanges, setShowChanges] = useState(false);

  function handleCopy() {
    copyToClipboard(FULL_DAX);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#060215" }}>

      {/* ── Top bar ── */}
      <div style={{ background: `linear-gradient(135deg, ${C.midnight}, ${C.eggplant})`, borderBottom: `2px solid ${C.deepPurple}` }}>
        <div className="max-w-5xl mx-auto px-6 py-5">

          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p style={{ color: C.lavender, fontSize: "0.62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>
                Power BI · HTML Content Visual
              </p>
              <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", letterSpacing: "-0.3px", lineHeight: 1.2 }}>
                Medida <code style={{ color: C.lavender, fontFamily: "monospace" }}>Tabela_HTML</code><br />
                <span style={{ color: "#bbb", fontWeight: 400, fontSize: "1rem" }}>Código completo — pronto para colar</span>
              </h1>
            </div>

            {/* Big copy button */}
            <button
              onClick={handleCopy}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "14px 28px",
                borderRadius: 14,
                backgroundColor: copied ? C.limeGreen : C.deepPurple,
                border: `2px solid ${copied ? C.limeGreen : C.violet}`,
                color: "#fff",
                fontWeight: 800,
                fontSize: "1rem",
                cursor: "pointer",
                transition: "all .2s",
                boxShadow: copied ? `0 0 24px ${C.limeGreen}55` : `0 0 24px ${C.deepPurple}55`,
                flexShrink: 0,
              }}
            >
              {copied
                ? <><Check size={20} /> Copiado!</>
                : <><Copy size={20} /> Copiar tudo</>
              }
            </button>
          </div>

          {/* Instructions */}
          <div className="flex items-start gap-3 mt-4 p-3 rounded-xl" style={{ backgroundColor: "#ffffff0c", border: "1px solid #ffffff15" }}>
            <Info size={14} color={C.amber} className="flex-shrink-0 mt-0.5" />
            <p style={{ color: "#bbb", fontSize: "0.76rem", lineHeight: 1.6 }}>
              <strong style={{ color: C.amber }}>Como usar:</strong>&nbsp;
              Abra o Power BI Desktop → clique na medida <code style={{ color: C.lavender }}>Tabela_HTML</code> → pressione&nbsp;
              <kbd style={{ backgroundColor: "#ffffff15", padding: "1px 6px", borderRadius: 4, color: "#ddd", fontFamily: "monospace" }}>Ctrl+A</kbd>
              &nbsp;para selecionar tudo → cole com&nbsp;
              <kbd style={{ backgroundColor: "#ffffff15", padding: "1px 6px", borderRadius: 4, color: "#ddd", fontFamily: "monospace" }}>Ctrl+V</kbd>
              &nbsp;→ clique em <strong style={{ color: "#fff" }}>Confirmar</strong>.
              As referências às suas tabelas e medidas foram mantidas idênticas ao original.
            </p>
          </div>

          {/* Changes toggle */}
          <button
            onClick={() => setShowChanges(!showChanges)}
            className="flex items-center gap-2 mt-3 transition-all"
            style={{ color: "#666", fontSize: "0.72rem", fontWeight: 600, backgroundColor: "transparent", border: "none", cursor: "pointer" }}
          >
            {showChanges ? <ChevronUp size={13}/> : <ChevronDown size={13}/>}
            {showChanges ? "Ocultar" : "Ver"} o que foi alterado em relação ao seu código original ({changes.length} mudanças)
          </button>

          {showChanges && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
              {changes.map((c) => (
                <div key={c.text} className="flex items-start gap-2 py-1">
                  <span style={{ fontSize: "0.85rem", lineHeight: 1.4, flexShrink: 0 }}>{c.icon}</span>
                  <p style={{ color: "#aaa", fontSize: "0.72rem", lineHeight: 1.5 }}>{c.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Color scale strip ── */}
      <div className="max-w-5xl mx-auto w-full px-6 pt-4">
        <div className="flex items-center gap-3 mb-1">
          <p style={{ color: "#444", fontSize: "0.62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>Escala de cores aplicada no código</p>
        </div>
        <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid #ffffff10" }}>
          {[
            { range: "0%",      color: "#7DC800", label: "Lime",        textColor: "#fff" },
            { range: "1–40%",   color: "#90C88A", label: "Sage",        textColor: "#fff" },
            { range: "41–79%",  color: "#FFC107", label: "Amber",       textColor: "#333" },
            { range: "80–84%",  color: "#FF8800", label: "Orange",      textColor: "#fff" },
            { range: "85–89%",  color: "#D84315", label: "Deep Orange", textColor: "#fff" },
            { range: "90–94%",  color: "#B5154F", label: "Crimson",     textColor: "#fff" },
            { range: "95–97%",  color: "#8B0000", label: "Dark Red",    textColor: "#fff" },
            { range: "98–100%", color: "#4A0000", label: "Extremo",     textColor: "#fff" },
          ].map((c) => (
            <div key={c.range} style={{ flex: 1, backgroundColor: c.color, padding: "8px 4px", textAlign: "center" }}>
              <div style={{ color: c.textColor, fontSize: "0.55rem", fontWeight: 800, opacity: 0.9 }}>{c.range}</div>
              <div style={{ color: c.textColor, fontSize: "0.5rem", opacity: 0.7, marginTop: 1 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Code block ── */}
      <div className="max-w-5xl mx-auto w-full px-6 py-4 flex-1">
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #ffffff15" }}>

          {/* Code header */}
          <div className="flex items-center justify-between px-5 py-3" style={{ backgroundColor: "#ffffff0c", borderBottom: "1px solid #ffffff12" }}>
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#ff5f57" }}/>
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#febc2e" }}/>
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#28c840" }}/>
              </div>
              <span style={{ color: C.lavender, fontSize: "0.7rem", fontWeight: 700, fontFamily: "monospace" }}>
                Tabela_HTML
              </span>
              <span style={{ backgroundColor: C.violet + "30", color: C.lavender, fontSize: "0.58rem", fontWeight: 700, padding: "2px 7px", borderRadius: 99 }}>
                DAX
              </span>
              <span style={{ color: "#444", fontSize: "0.65rem" }}>
                {FULL_DAX.split("\n").length} linhas
              </span>
            </div>
            <button
              onClick={handleCopy}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "6px 14px",
                borderRadius: 8,
                backgroundColor: copied ? C.limeGreen + "22" : "#ffffff12",
                border: `1px solid ${copied ? C.limeGreen : "#ffffff22"}`,
                color: copied ? C.limeGreen : "#aaa",
                fontSize: "0.7rem", fontWeight: 700,
                cursor: "pointer", transition: "all .15s",
              }}
            >
              {copied ? <Check size={12}/> : <Copy size={12}/>}
              {copied ? "Copiado!" : "Copiar"}
            </button>
          </div>

          {/* The actual code */}
          <pre
            style={{
              backgroundColor: "#030110",
              color: "#e0d5f5",
              fontSize: "0.73rem",
              lineHeight: 1.85,
              margin: 0,
              padding: "20px 22px",
              fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
              whiteSpace: "pre",
              overflowX: "auto",
              maxHeight: "72vh",
              overflowY: "auto",
            }}
          >
            {FULL_DAX.split("\n").map((line, i) => {
              // syntax highlight classes
              const isComment    = line.trim().startsWith("/*") || line.trim().startsWith("*") || line.trim().startsWith("//");
              const isKeyword    = /^\s*(VAR|RETURN|CALCULATE|CONCATENATEX|FILTER|SWITCH|IF|FORMAT|VALUES|REMOVEFILTERS|NOT|ISBLANK|AND|OR|SUBSTITUTE)\b/.test(line);
              const isMeasureRef = /\[.*?\]/.test(line);
              const isString     = line.includes('"') && !isComment;
              const isSection    = line.trim().startsWith("VAR ") && !line.includes("=\n");

              let color = "#e0d5f5";
              if (isComment)   color = "#4a4a6a";
              else if (isSection) color = "#C8A0D8";

              return (
                <div key={i} style={{ display: "flex", minHeight: "1.85em" }}>
                  {/* Line number */}
                  <span
                    style={{
                      color: "#2a1a4a",
                      fontSize: "0.63rem",
                      userSelect: "none",
                      width: 36,
                      textAlign: "right",
                      paddingRight: 16,
                      flexShrink: 0,
                      lineHeight: "1.85em",
                    }}
                  >
                    {i + 1}
                  </span>
                  {/* Line content with inline highlight */}
                  <span style={{ color, flex: 1 }}>
                    {isComment ? (
                      <span style={{ color: "#3a3a5a" }}>{line}</span>
                    ) : (
                      line
                        .split(/(\[.*?\]|"[^"]*"|\b(?:VAR|RETURN|CALCULATE|CONCATENATEX|FILTER|SWITCH|TRUE|IF|FORMAT|VALUES|REMOVEFILTERS|NOT|ISBLANK|SUBSTITUTE)\b)/)
                        .map((part, pi) => {
                          if (/^\[.*\]$/.test(part))  return <span key={pi} style={{ color: "#7DC800" }}>{part}</span>;
                          if (/^".*"$/.test(part))    return <span key={pi} style={{ color: "#FFC107" }}>{part}</span>;
                          if (/^(VAR|RETURN)$/.test(part)) return <span key={pi} style={{ color: "#C8A0D8", fontWeight: 700 }}>{part}</span>;
                          if (/^(CALCULATE|CONCATENATEX|FILTER|SWITCH|TRUE|IF|FORMAT|VALUES|REMOVEFILTERS|NOT|ISBLANK|SUBSTITUTE)$/.test(part))
                            return <span key={pi} style={{ color: "#9B59B6" }}>{part}</span>;
                          return <span key={pi}>{part}</span>;
                        })
                    )}
                  </span>
                </div>
              );
            })}
          </pre>
        </div>

        {/* Bottom copy button */}
        <div className="flex justify-center mt-5 pb-6">
          <button
            onClick={handleCopy}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "14px 40px",
              borderRadius: 14,
              backgroundColor: copied ? C.limeGreen : C.deepPurple,
              border: `2px solid ${copied ? C.limeGreen : C.violet}`,
              color: "#fff",
              fontWeight: 800,
              fontSize: "1rem",
              cursor: "pointer",
              transition: "all .2s",
              boxShadow: copied ? `0 0 30px ${C.limeGreen}55` : `0 0 20px ${C.deepPurple}55`,
            }}
          >
            {copied
              ? <><Check size={20} /> Copiado com sucesso!</>
              : <><Copy size={20} /> Copiar código completo</>
            }
          </button>
        </div>
      </div>
    </div>
  );
}