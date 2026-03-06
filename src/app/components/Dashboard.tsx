import { useState } from "react";
import {
  ChevronDown, Calendar, Clock,
  BarChart2, Users, TrendingUp, AlertCircle, Timer
} from "lucide-react";

// ══════════════════════════════════════════════════════════════════════
//  PALETA VIVO — 15 CORES OFICIAIS
// ══════════════════════════════════════════════════════════════════════
const C = {
  // PALETA VIVO (10)
  deepPurple:  "#660099",   // Roxo Vivo
  hotPink:     "#EB3C7D",   // Rosa Quente
  violet:      "#BD4AFF",   // Violeta
  eggplant:    "#380054",   // Berinjela
  babyPink:    "#FF96B2",   // Rosa Bebê
  crimson:     "#CC3D70",   // Framboesa
  amber:       "#FFB84C",   // Âmbar
  orange:      "#FF9900",   // Laranja
  sageGreen:   "#B2D682",   // Verde Sálvia
  limeGreen:   "#82D400",   // Verde Lima
  // PALETA GRÁFICOS (4)
  grayLight:   "#D1D1D1",   // Cinza Claro
  grayMid:     "#A6A6A6",   // Cinza Médio
  purpleChart: "#78009F",   // Roxo Gráfico
  lavender:    "#B675CB",   // Lavanda
  // COR DA FONTE (1)
  charcoal:    "#595959",   // Carvão
};

// ── Escala de ocupação → 6 níveis limpos ─────────────────────────────
function getOcpColor(val: number | null): string {
  if (val === null) return "transparent";
  if (val === 0)    return C.limeGreen;    // 0%       → Verde Lima
  if (val <= 40)    return C.sageGreen;    // 1–40%    → Verde Sálvia
  if (val <= 79)    return C.amber;        // 41–79%   → Âmbar
  if (val <= 89)    return C.orange;       // 80–89%   → Laranja
  if (val < 100)    return C.hotPink;      // 90–99%   → Rosa Quente
  return C.crimson;                        // 100%     → #CC3D70
}

// ── Mock data ──────────────────────────────────────────────────────────
const stores = [
  "157634","98499","92099","27990","159482",
  "113004","65078","153546","161427","161859","176629","126029",
];

type Row = {
  interval: string;
  values: Record<string, number | null>;
  ocpTotal: number | null;
  abn: number | null;
  ofe: number | null;
  tma: string | null;
  tme: string | null;
};

const rows: Row[] = [
  { interval:"09:45", values:{157634:0,  98499:null,92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:0.0,  abn:null, ofe:null, tma:null,    tme:null },
  { interval:"10:00", values:{157634:0,  98499:null,92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:0.0,  abn:null, ofe:null, tma:null,    tme:null },
  { interval:"10:15", values:{157634:0,  98499:null,92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:0.0,  abn:null, ofe:null, tma:null,    tme:null },
  { interval:"10:30", values:{157634:67, 98499:null,92099:27,  27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:18.7, abn:0.0,  ofe:2,    tma:"00:12", tme:"00:00" },
  { interval:"10:45", values:{157634:67, 98499:null,92099:93,  27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:32.0, abn:0.0,  ofe:2,    tma:"00:35", tme:"00:25" },
  { interval:"11:00", values:{157634:80, 98499:null,92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:36.0, abn:0.0,  ofe:1,    tma:"00:28", tme:"00:03" },
  { interval:"11:15", values:{157634:100,98499:null,92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:40.0, abn:null, ofe:null, tma:null,    tme:null },
  { interval:"11:30", values:{157634:13, 98499:null,92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:22.7, abn:null, ofe:null, tma:null,    tme:null },
  { interval:"11:45", values:{157634:0,  98499:null,92099:80,  27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:16.0, abn:null, ofe:null, tma:null,    tme:null },
  { interval:"12:00", values:{157634:0,  98499:0,   92099:13,  27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:2.3,  abn:0.0,  ofe:1,    tma:"01:13", tme:"00:01" },
  { interval:"12:15", values:{157634:0,  98499:53,  92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:25.6, abn:0.0,  ofe:1,    tma:"00:44", tme:"00:00" },
  { interval:"12:30", values:{157634:0,  98499:100, 92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:33.3, abn:null, ofe:null, tma:null,    tme:null },
  { interval:"12:45", values:{157634:0,  98499:100, 92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:33,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:38.9, abn:0.0,  ofe:2,    tma:"00:02", tme:"00:10" },
  { interval:"13:00", values:{157634:0,  98499:47,  92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:24.4, abn:null, ofe:null, tma:null,    tme:null },
  { interval:"13:15", values:{157634:0,  98499:7,   92099:73,  27990:null,159482:null,113004:0,  65078:33, 153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:18.9, abn:0.0,  ofe:2,    tma:"00:08", tme:"00:00" },
  { interval:"13:30", values:{157634:0,  98499:93,  92099:0,   27990:null,159482:null,113004:0,  65078:87, 153546:0,   161427:null,161859:null,176629:null,126029:null}, ocpTotal:26.7, abn:0.0,  ofe:4,    tma:"00:54", tme:"00:13" },
  { interval:"13:45", values:{157634:100,98499:100, 92099:100, 27990:null,159482:null,113004:80, 65078:93, 153546:87,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:94.3, abn:3.5,  ofe:7,    tma:"00:52", tme:"00:18" },
  { interval:"14:00", values:{157634:87, 98499:100, 92099:93,  27990:null,159482:null,113004:82, 65078:80, 153546:100, 161427:null,161859:null,176629:null,126029:null}, ocpTotal:91.8, abn:2.0,  ofe:5,    tma:"00:48", tme:"00:12" },
];

// ── KPI cards ─────────────────────────────────────────────────────────
const kpis = [
  { label:"LOJAS ATIVAS",      value:"12",    icon:<Users size={16}/>,      color:C.deepPurple,  bg:`${C.deepPurple}14` },
  { label:"OCP MÉDIA GERAL",   value:"23,9%", icon:<BarChart2 size={16}/>,  color:C.purpleChart, bg:`${C.purpleChart}14` },
  { label:"PICO DE OCUPAÇÃO",  value:"40,0%", icon:<TrendingUp size={16}/>, color:C.orange,      bg:`${C.orange}18` },
  { label:"INTERVALO CRÍTICO", value:"11:15", icon:<Timer size={16}/>,      color:C.crimson,     bg:`${C.crimson}14` },
];

// ── Legenda da escala ─────────────────────────────────────────────────
const LEGEND = [
  { color: C.limeGreen,  label: "0% — Livre" },
  { color: C.sageGreen,  label: "1–40% — Baixo" },
  { color: C.amber,      label: "41–79% — Médio" },
  { color: C.orange,     label: "80–89% — Alto" },
  { color: C.hotPink,    label: "90–99% — Atenção" },
  { color: C.crimson,    label: "100% — Crítico" },
];

// ── FilterPill ────────────────────────────────────────────────────────
function FilterPill({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span style={{ fontSize:"0.57rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.08em" }}>
        {label}
      </span>
      <button
        className="flex items-center gap-1.5 rounded-lg border transition-colors bg-white"
        style={{ borderColor:`${C.deepPurple}25`, padding:"5px 10px", fontSize:"0.72rem", fontWeight:600, color:C.charcoal }}
      >
        {icon && <span style={{ color:C.deepPurple }}>{icon}</span>}
        {value}
        <ChevronDown size={11} color={C.deepPurple} />
      </button>
    </div>
  );
}

// ── OcpCell: texto colorido + mini barra ──────────────────────────────
function OcpCell({ val }: { val: number | null }) {
  if (val === null) {
    return (
      <td style={{ padding:"5px 8px", textAlign:"center", minWidth:66 }}>
        <span style={{ color:C.grayLight, fontSize:"0.68rem" }}>—</span>
      </td>
    );
  }
  const color = getOcpColor(val);
  return (
    <td style={{ padding:"4px 8px", textAlign:"center", minWidth:66 }}>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
        <span style={{ color, fontWeight:700, fontSize:"0.74rem" }}>{val}%</span>
        <div style={{ width:40, height:3, borderRadius:99, backgroundColor:`${color}28`, overflow:"hidden" }}>
          <div style={{ width:`${Math.min(val,100)}%`, height:"100%", backgroundColor:color, borderRadius:99 }} />
        </div>
      </div>
    </td>
  );
}

// ══════════════════════════════════════════════════════════════════════
export function Dashboard() {
  const [activeAgg, setActiveAgg] = useState<"acumulado"|"DU">("acumulado");
  const [showCritical, setShowCritical] = useState(true);

  const isCritical = (row: Row) =>
    showCritical && row.ocpTotal !== null && row.ocpTotal >= 80;

  return (
    <div className="min-h-screen" style={{ backgroundColor:"#F8F5FC" }}>

      {/* ── Barra de filtros ── */}
      <div style={{ backgroundColor:"#fff", borderBottom:`1px solid ${C.deepPurple}18`, padding:"10px 20px" }}>
        <div className="flex items-end gap-3 flex-wrap">
          <FilterPill label="MÊS / ANO"            value="2026 (ano) + jan" />
          <FilterPill label="DIA DA SEMANA"         value="Todos" />
          <FilterPill label="DIAS COMUNS"           value="dia útil" />
          <FilterPill label="DIA DO MÊS"            value="30/01/26" />
          <FilterPill label="INTERVALO ENTRE DATAS" value="30/01/2026 – 30/01/2026" icon={<Calendar size={11}/>} />

          {/* Agregação */}
          <div className="flex flex-col gap-0.5">
            <span style={{ fontSize:"0.57rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.08em" }}>AGREGAÇÃO</span>
            <div className="flex rounded-lg overflow-hidden" style={{ border:`1px solid ${C.deepPurple}25` }}>
              {(["acumulado","DU"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setActiveAgg(v)}
                  style={{
                    padding:"5px 14px",
                    backgroundColor: activeAgg === v ? C.deepPurple : "#fff",
                    color: activeAgg === v ? "#fff" : C.charcoal,
                    fontSize:"0.72rem", fontWeight:700,
                    border:"none", cursor:"pointer",
                    transition:"all .15s",
                  }}
                >{v}</button>
              ))}
            </div>
          </div>

          <FilterPill label="VISUALIZAÇÃO" value="intra-hora" icon={<Clock size={11}/>} />

          {/* Botão crítico */}
          <div className="ml-auto flex flex-col gap-0.5">
            <span style={{ fontSize:"0.57rem", color:"transparent" }}>.</span>
            <button
              onClick={() => setShowCritical(!showCritical)}
              className="flex items-center gap-2 rounded-lg border transition-all"
              style={{
                padding:"5px 14px",
                borderColor: showCritical ? C.crimson : `${C.deepPurple}25`,
                backgroundColor: showCritical ? C.crimson : "#fff",
                color: showCritical ? "#fff" : C.grayMid,
                fontSize:"0.72rem", fontWeight:700,
              }}
            >
              <AlertCircle size={13} />
              Destacar críticos
            </button>
          </div>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-5 pt-4 pb-2">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="bg-white rounded-2xl flex items-center gap-3"
            style={{ padding:"14px 16px", border:`1px solid ${C.deepPurple}14`, boxShadow:`0 1px 8px ${C.deepPurple}08` }}
          >
            {/* Ícone */}
            <div
              className="rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ width:38, height:38, backgroundColor:k.bg, color:k.color }}
            >
              {k.icon}
            </div>
            {/* Texto */}
            <div>
              <p style={{ fontSize:"0.55rem", fontWeight:800, color:C.grayMid, textTransform:"uppercase", letterSpacing:"0.08em" }}>{k.label}</p>
              <p style={{ fontSize:"1.3rem", fontWeight:900, color:k.color, lineHeight:1.1, marginTop:1 }}>{k.value}</p>
            </div>
            {/* Acento lateral */}
            <div style={{ marginLeft:"auto", width:3, height:28, borderRadius:99, backgroundColor:k.color, opacity:0.35 }} />
          </div>
        ))}
      </div>

      {/* ── Banner ── */}
      <div
        className="mx-5 mb-3 flex items-center gap-3 rounded-xl"
        style={{
          padding:"10px 18px",
          background:`linear-gradient(135deg, ${C.eggplant} 0%, ${C.deepPurple} 55%, ${C.purpleChart} 100%)`,
          boxShadow:`0 2px 16px ${C.deepPurple}30`,
        }}
      >
        <BarChart2 size={15} color={C.lavender} />
        <span style={{ color:"#fff", fontWeight:700, fontSize:"0.83rem" }}>
          Informações sobre volumes totais das lojas
        </span>
        <div className="flex items-center gap-4 ml-auto flex-wrap">
          {[
            { dot:C.limeGreen, label:"0% (livre)" },
            { dot:C.amber,     label:"1–79% (normal)" },
            { dot:C.hotPink,   label:"80–89% (atenção)" },
            { dot:C.crimson,   label:"≥90% (crítico)" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div style={{ width:9, height:9, borderRadius:"50%", backgroundColor:l.dot }} />
              <span style={{ color:"#ffffffbb", fontSize:"0.61rem", fontWeight:600 }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tabela ── */}
      <div
        className="mx-5 mb-5 bg-white rounded-2xl overflow-auto"
        style={{ border:`1px solid ${C.deepPurple}18`, boxShadow:`0 2px 20px ${C.deepPurple}08` }}
      >
        <table style={{ borderCollapse:"collapse", width:"100%", tableLayout:"auto" }}>

          {/* THEAD */}
          <thead>
            <tr style={{ background:`linear-gradient(90deg, ${C.eggplant} 0%, ${C.deepPurple} 100%)` }}>

              {/* Intervalo */}
              <th style={{
                position:"sticky", left:0, zIndex:10,
                background:`linear-gradient(90deg, ${C.eggplant}, ${C.eggplant})`,
                padding:"11px 16px", textAlign:"left",
                borderRight:`2px solid ${C.deepPurple}`,
                minWidth:90,
              }}>
                <span style={{ color:"#ffffff70", fontSize:"0.6rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.12em" }}>
                  INTERVALO
                </span>
              </th>

              {/* Lojas */}
              {stores.map((s) => (
                <th key={s} style={{ padding:"11px 8px", textAlign:"center", minWidth:70 }}>
                  <span style={{ color:C.lavender, fontSize:"0.62rem", fontWeight:700 }}>{s}</span>
                </th>
              ))}

              {/* Colunas resumo */}
              {[
                { key:"ocpTotal", label:"% Ocp Total", w:90 },
                { key:"abn",      label:"% Abn",        w:58 },
                { key:"ofe",      label:"Ofe",           w:52 },
                { key:"tma",      label:"TMA",           w:62 },
                { key:"tme",      label:"TME",           w:62 },
              ].map((col) => (
                <th
                  key={col.key}
                  style={{
                    padding:"11px 10px", textAlign:"center", minWidth:col.w,
                    borderLeft: col.key === "ocpTotal" ? `2px solid ${C.deepPurple}` : undefined,
                  }}
                >
                  <span style={{ color:C.lavender, fontSize:"0.6rem", fontWeight:700, whiteSpace:"nowrap" }}>
                    {col.label}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          {/* TBODY */}
          <tbody>
            {rows.map((row, ri) => {
              const crit = isCritical(row);
              const alt  = ri % 2 !== 0;

              // Cor de fundo da linha
              const rowBg = crit
                ? "#FFF0F4"           // rosado muito suave só nos críticos
                : alt
                  ? "#FAFAFA"         // cinza padrão alternado
                  : "#ffffff";

              return (
                <tr
                  key={row.interval}
                  style={{
                    backgroundColor: rowBg,
                    borderLeft: crit ? `3px solid ${C.crimson}` : "3px solid transparent",
                    borderBottom: `1px solid ${C.deepPurple}10`,
                  }}
                >
                  {/* Célula Intervalo */}
                  <td style={{
                    position:"sticky", left:0, zIndex:5,
                    backgroundColor: rowBg,
                    padding:"6px 16px",
                    borderRight:`1px solid ${C.deepPurple}15`,
                    whiteSpace:"nowrap",
                  }}>
                    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                      {/* Dot de status */}
                      <span style={{
                        width:7, height:7, borderRadius:"50%", display:"inline-block", flexShrink:0,
                        backgroundColor: crit ? C.crimson : "transparent",
                      }} />
                      <span style={{ color:C.eggplant, fontWeight:700, fontSize:"0.78rem", fontFamily:"monospace" }}>
                        {row.interval}
                      </span>
                    </div>
                  </td>

                  {/* Células das lojas */}
                  {stores.map((s) => (
                    <OcpCell key={s} val={row.values[s] ?? null} />
                  ))}

                  {/* % Ocp Total */}
                  <td style={{ padding:"4px 10px", textAlign:"center", borderLeft:`2px solid ${C.deepPurple}12` }}>
                    {row.ocpTotal !== null ? (() => {
                      const col = getOcpColor(row.ocpTotal);
                      return (
                        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                          <span style={{ fontWeight:900, fontSize:"0.83rem", color:col }}>
                            {row.ocpTotal.toFixed(1)}%
                          </span>
                          <div style={{ width:54, height:4, borderRadius:99, backgroundColor:`${col}25`, overflow:"hidden" }}>
                            <div style={{ width:`${Math.min(row.ocpTotal,100)}%`, height:"100%", backgroundColor:col, borderRadius:99 }} />
                          </div>
                        </div>
                      );
                    })() : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* % Abn */}
                  <td style={{ padding:"6px 10px", textAlign:"center" }}>
                    {row.abn !== null
                      ? <span style={{ fontSize:"0.72rem", fontWeight:700, color: row.abn > 0 ? C.hotPink : C.charcoal }}>
                          {row.abn.toFixed(1)}%
                        </span>
                      : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* Ofe */}
                  <td style={{ padding:"6px 10px", textAlign:"center" }}>
                    {row.ofe !== null
                      ? <span style={{
                          display:"inline-flex", alignItems:"center", justifyContent:"center",
                          width:24, height:24, borderRadius:"50%",
                          backgroundColor:C.violet, color:"#fff",
                          fontSize:"0.68rem", fontWeight:900,
                        }}>{row.ofe}</span>
                      : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* TMA */}
                  <td style={{ padding:"6px 10px", textAlign:"center" }}>
                    {row.tma
                      ? <span style={{ fontSize:"0.72rem", fontWeight:700, color:C.eggplant, fontFamily:"monospace" }}>{row.tma}</span>
                      : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* TME */}
                  <td style={{ padding:"6px 10px", textAlign:"center" }}>
                    {row.tme
                      ? <span style={{ fontSize:"0.72rem", fontWeight:600, color:C.charcoal, fontFamily:"monospace" }}>{row.tme}</span>
                      : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* ── Rodapé com legenda da escala ── */}
        <div
          style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            flexWrap:"wrap", gap:10,
            padding:"10px 20px",
            borderTop:`1px solid ${C.deepPurple}12`,
            backgroundColor:`${C.deepPurple}04`,
          }}
        >
          {/* Escala visual contínua */}
          <div style={{ display:"flex", alignItems:"center", gap:3, flexWrap:"wrap" }}>
            {LEGEND.map((l) => (
              <div key={l.label} style={{ display:"flex", alignItems:"center", gap:5 }}>
                <div style={{ width:9, height:9, borderRadius:"50%", backgroundColor:l.color, flexShrink:0 }} />
                <span style={{ fontSize:"0.6rem", fontWeight:600, color:C.charcoal, whiteSpace:"nowrap" }}>{l.label}</span>
                {l.label !== LEGEND[LEGEND.length - 1].label && (
                  <span style={{ color:`${C.deepPurple}30`, fontSize:"0.7rem", marginLeft:2 }}>·</span>
                )}
              </div>
            ))}
          </div>

          <span style={{ fontSize:"0.58rem", color:C.grayMid }}>
            {rows.length} intervalos · {stores.length} lojas · 30/01/2026
          </span>
        </div>
      </div>
    </div>
  );
}