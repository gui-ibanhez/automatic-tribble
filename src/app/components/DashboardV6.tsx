/* ══════════════════════════════════════════════════════
   DASHBOARD V6 — VISÃO DIRETORES
   100vh · sem scroll · 6 KPIs
   Layout: Regionais | Lojas  ➜  Escadinha de Ocupação (bottom)
══════════════════════════════════════════════════════ */
import { useState } from "react";
import {
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, LabelList, ResponsiveContainer,
} from "recharts";
import { SharedKpiCard } from "./shared/SharedKpiCard";
import { ChartInfo } from "./shared/ChartInfo";
import { DashNavBar } from "./shared/DashNavBar";

/* ── Paleta Vivo ── */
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
  bg:          "#F4F2F8",
};

/* ── helpers ── */
function ocpColor(v: number) {
  if (v === 0)  return C.limeGreen;
  if (v <= 40)  return C.sageGreen;
  if (v <= 60)  return C.amber;
  if (v <= 80)  return C.orange;
  if (v < 100)  return C.hotPink;
  return C.crimson;
}
function ocpLabel(v: number) {
  if (v === 0)  return "Livre";
  if (v <= 40)  return "Baixa";
  if (v <= 60)  return "Moderada";
  if (v <= 80)  return "Ideal";
  if (v < 100)  return "Atenção";
  return "Crítico";
}
function abnColor(v: number) {
  if (v <= 1)   return C.limeGreen;
  if (v <= 2.5) return C.amber;
  if (v <= 5)   return C.hotPink;
  return C.crimson;
}
function tmaColor(s: number) {
  if (s <= 1800) return C.limeGreen;
  if (s <= 2700) return C.amber;
  if (s <= 3600) return C.hotPink;
  return C.crimson;
}
function fmtTma(s: number) {
  const m = Math.floor(s / 60), sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

/* ══════════════════════════════════════════════════════
   DADOS
══════════════════════════════════════════════════════ */
const REGIONAIS = [
  { id:"R7", name:"Norte / CO",   ocp:103, trend:+12.1, criticas:9,  atencao:8,  total:21, vol:287, tma:3720, abn:7.8 },
  { id:"R3", name:"RJ / ES",      ocp:92,  trend:+8.5,  criticas:15, atencao:12, total:41, vol:423, tma:3312, abn:5.3 },
  { id:"R8", name:"ABC / Santos", ocp:83,  trend:+5.8,  criticas:4,  atencao:6,  total:15, vol:134, tma:2892, abn:4.2 },
  { id:"R1", name:"SP Capital",   ocp:78,  trend:+3.2,  criticas:6,  atencao:14, total:52, vol:312, tma:2550, abn:2.1 },
  { id:"R4", name:"MG",           ocp:62,  trend:+1.2,  criticas:2,  atencao:4,  total:35, vol:215, tma:2310, abn:1.4 },
  { id:"R6", name:"Nordeste",     ocp:55,  trend:+0.7,  criticas:1,  atencao:5,  total:42, vol:198, tma:2040, abn:1.1 },
  { id:"R2", name:"SP Interior",  ocp:45,  trend:-1.8,  criticas:1,  atencao:3,  total:38, vol:178, tma:1740, abn:0.8 },
  { id:"R5", name:"Sul",          ocp:34,  trend:-4.3,  criticas:1,  atencao:2,  total:44, vol:142, tma:1260, abn:0.5 },
].sort((a, b) => b.ocp - a.ocp);

const LOJAS_TOP = [
  { cn:"161859", reg:"Norte/CO",   ocp:142 },
  { cn:"92099",  reg:"RJ/ES",      ocp:128 },
  { cn:"98499",  reg:"SP Capital", ocp:115 },
  { cn:"176629", reg:"Norte/CO",   ocp:112 },
  { cn:"157634", reg:"RJ/ES",      ocp:108 },
  { cn:"113004", reg:"ABC",        ocp:100 },
  { cn:"153546", reg:"SP Capital", ocp:97  },
  { cn:"65078",  reg:"RJ/ES",      ocp:95  },
];
const LOJAS_BOTTOM = [
  { cn:"210345", reg:"Sul",         ocp:5  },
  { cn:"198271", reg:"SP Interior", ocp:9  },
  { cn:"203490", reg:"Sul",         ocp:12 },
  { cn:"187654", reg:"Nordeste",    ocp:15 },
  { cn:"195001", reg:"SP Interior", ocp:18 },
  { cn:"201337", reg:"MG",          ocp:21 },
  { cn:"178902", reg:"Sul",         ocp:25 },
  { cn:"199043", reg:"Nordeste",    ocp:28 },
];

/* Escadinha — todos os intervalos de 15min do dia */
const ESCADINHA = [
  { iv:"09:45", ocp:20  },
  { iv:"10:00", ocp:8   },
  { iv:"10:15", ocp:12  },
  { iv:"10:30", ocp:19  },
  { iv:"10:45", ocp:25  },
  { iv:"11:00", ocp:32  },
  { iv:"11:15", ocp:38  },
  { iv:"11:30", ocp:45  },
  { iv:"11:45", ocp:52  },
  { iv:"12:00", ocp:56  },
  { iv:"12:15", ocp:48  },
  { iv:"12:30", ocp:72  },
  { iv:"12:45", ocp:75  },
  { iv:"13:00", ocp:82  },
  { iv:"13:15", ocp:85  },
  { iv:"13:30", ocp:88  },
  { iv:"13:45", ocp:94  },
  { iv:"14:00", ocp:92  },
];
const NOW_IV = "13:45";

/* ── Globais ── */
const totalLojas    = REGIONAIS.reduce((s, r) => s + r.total, 0);
const totalCriticas = REGIONAIS.reduce((s, r) => s + r.criticas, 0);
const totalAtencao  = REGIONAIS.reduce((s, r) => s + r.atencao, 0);
const avgOcp        = Math.round(REGIONAIS.reduce((s, r) => s + r.ocp * r.total, 0) / totalLojas);
const regCriticas   = REGIONAIS.filter(r => r.ocp >= 100).length;
const avgAbn        = +(REGIONAIS.reduce((s, r) => s + r.abn, 0) / REGIONAIS.length).toFixed(1);
const avgTma        = Math.round(REGIONAIS.reduce((s, r) => s + r.tma, 0) / REGIONAIS.length);
const avgTrend      = +(REGIONAIS.reduce((s, r) => s + r.trend, 0) / REGIONAIS.length).toFixed(1);
const maxOcp        = Math.max(...REGIONAIS.map(r => r.ocp));

/* ══════════════════════════════════════════════════════
   ESCADINHA — label customizado
══════════════════════════════════════════════════════ */
function EscadinhaLabel(props: any) {
  const { x, y, width, value, index } = props;
  const isNow  = ESCADINHA[index]?.iv === NOW_IV;
  const color  = ocpColor(value);
  return (
    <text
      x={x + width / 2}
      y={y - 5}
      textAnchor="middle"
      fill={isNow ? C.eggplant : color}
      fontSize={isNow ? 8.5 : 7.5}
      fontWeight={isNow ? 900 : 700}
      fontFamily="Segoe UI, Arial, sans-serif"
    >
      {value}%
    </text>
  );
}

/* tooltip da escadinha */
function EscadinhaTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const val   = payload[0]?.value as number;
  const color = ocpColor(val);
  const isNow = label === NOW_IV;
  return (
    <div style={{
      background:"#fff", border:`1.5px solid ${color}`,
      borderRadius:9, padding:"6px 11px",
      boxShadow:`0 4px 16px ${color}30`,
    }}>
      <div style={{ fontSize:"0.5rem", color:"#A6A6A6", fontWeight:700, textTransform:"uppercase" as const, letterSpacing:"0.06em" }}>
        {isNow ? "⬤ AGORA  " : ""}{label}
      </div>
      <div style={{ fontSize:"1.15rem", fontWeight:900, color, lineHeight:1.1 }}>{val}%</div>
      <div style={{ fontSize:"0.5rem", fontWeight:700, color }}>{ocpLabel(val)}</div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   PAINEL LOJAS
══════════════════════════════════════════════════════ */
function LojaPanel() {
  const [mode, setMode] = useState<"top"|"bottom">("top");
  const lojas      = mode === "top" ? LOJAS_TOP : LOJAS_BOTTOM;
  const isCritMode = mode === "top";

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
      {/* header */}
      <div style={{
        flexShrink:0,
        background: isCritMode
          ? `linear-gradient(135deg, ${C.eggplant}, ${C.crimson}C0)`
          : `linear-gradient(135deg, ${C.eggplant}, ${C.purpleChart}C0)`,
        padding:"7px 12px",
      }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
          <span style={{ fontSize:"0.58rem", fontWeight:900, color:"#fff", textTransform:"uppercase" as const, letterSpacing:"0.07em" }}>
            {isCritMode ? "⚠ Top Lojas" : "✓ Bottom Lojas"}
          </span>
          <div style={{ display:"flex", borderRadius:7, overflow:"hidden", border:"1px solid rgba(255,255,255,.2)" }}>
            {(["top","bottom"] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                padding:"2px 9px", border:"none", cursor:"pointer",
                fontSize:"0.55rem", fontWeight:800,
                backgroundColor: mode === m ? "rgba(255,255,255,.25)" : "transparent",
                color: mode === m ? "#fff" : "rgba(255,255,255,.45)",
                textTransform:"uppercase" as const, letterSpacing:"0.04em",
              }}>
                {m === "top" ? "▲ Top" : "▼ Bottom"}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center" }}>
          <span style={{ flex:1, fontSize:"0.43rem", color:"rgba(255,255,255,.4)", textTransform:"uppercase" as const, letterSpacing:"0.06em" }}>CN · Regional</span>
          <span style={{ width:44, textAlign:"right", fontSize:"0.43rem", fontWeight:800, color:"rgba(255,255,255,.4)", textTransform:"uppercase" as const }}>% OCP</span>
        </div>
      </div>

      {/* linhas */}
      <div style={{ flex:1, minHeight:0, padding:"5px 10px", display:"flex", flexDirection:"column", justifyContent:"space-around" }}>
        {lojas.map((s, i) => {
          const color  = ocpColor(s.ocp);
          const isEdge = i === 0;
          return (
            <div key={s.cn} style={{
              display:"flex", alignItems:"center", gap:7,
              padding:"3px 6px", borderRadius:8,
              backgroundColor: isEdge ? `${color}10` : "transparent",
              borderLeft:`3px solid ${color}`,
            }}>
              <span style={{ width:16, flexShrink:0, fontSize:"0.52rem", fontWeight:900, color: i < 3 ? color : "#C0B8CC" }}>{i + 1}º</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:"0.68rem", fontWeight:900, color:C.eggplant, fontFamily:"monospace", lineHeight:1.2 }}>{s.cn}</div>
                <div style={{ fontSize:"0.51rem", color:"#A6A6A6", lineHeight:1 }}>{s.reg}</div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:2, width:44, flexShrink:0 }}>
                <span style={{ fontSize:"0.85rem", fontWeight:900, color, lineHeight:1 }}>{s.ocp}%</span>
                <div style={{ width:36, height:3, borderRadius:99, backgroundColor:`${color}20`, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${Math.min((s.ocp / 150) * 100, 100)}%`, backgroundColor:color, borderRadius:99 }}/>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* rodapé */}
      <div style={{ flexShrink:0, padding:"4px 10px", borderTop:`1px solid ${C.deepPurple}08`, display:"flex", gap:8, flexWrap:"wrap" as const, alignItems:"center" }}>
        {[{ c:C.crimson,l:"≥100%" },{ c:C.hotPink,l:"80–99%" },{ c:C.sageGreen,l:"≤40%" },{ c:C.limeGreen,l:"livre" }].map(({ c, l }) => (
          <div key={l} style={{ display:"flex", alignItems:"center", gap:3 }}>
            <div style={{ width:7, height:7, borderRadius:2, backgroundColor:c }}/>
            <span style={{ fontSize:"0.46rem", color:"#A6A6A6" }}>{l}</span>
          </div>
        ))}
        <span style={{ marginLeft:"auto", fontSize:"0.46rem", color:"#A6A6A6" }}>apenas % OCP por CN</span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════════ */
export function DashboardV6({ onNavigate }: { onNavigate?: (v: string) => void }) {
  return (
    <div style={{
      height:"100vh", display:"flex", flexDirection:"column",
      backgroundColor:C.bg,
      fontFamily:"Segoe UI, Arial, sans-serif",
      overflow:"hidden",
    }}>

      {/* ══ HEADER ══ */}
      <div style={{
        flexShrink:0,
        background:`linear-gradient(135deg, ${C.eggplant} 0%, ${C.purpleChart} 100%)`,
        height:44, display:"flex", alignItems:"center",
        padding:"0 18px", gap:14,
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{
            width:25, height:25, borderRadius:6,
            background:`linear-gradient(135deg, ${C.lavender}, ${C.deepPurple})`,
            display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <span style={{ color:"#fff", fontWeight:900, fontSize:"0.76rem" }}>V</span>
          </div>
          <div>
            <div style={{ color:"#fff", fontWeight:900, fontSize:"0.72rem", lineHeight:1 }}>VIVO</div>
            <div style={{ color:C.lavender, fontSize:"0.45rem", fontWeight:700, textTransform:"uppercase" as const, letterSpacing:"0.08em" }}>Visão Diretores · v6</div>
          </div>
        </div>
        <div style={{ width:1, height:18, backgroundColor:"rgba(255,255,255,.15)" }}/>
        <div style={{ display:"flex", alignItems:"center", gap:5, padding:"2px 10px 2px 6px", borderRadius:99, backgroundColor:`${ocpColor(avgOcp)}22`, border:`1px solid ${ocpColor(avgOcp)}50` }}>
          <div style={{ width:6, height:6, borderRadius:"50%", backgroundColor:ocpColor(avgOcp) }}/>
          <span style={{ color:ocpColor(avgOcp), fontWeight:900, fontSize:"0.67rem" }}>{ocpLabel(avgOcp).toUpperCase()}</span>
        </div>
        <div style={{ flex:1 }}/>
        {onNavigate && (
          <DashNavBar current="dashboardv6" onNavigate={onNavigate as any} theme="dark"/>
        )}
        <div style={{ width:1, height:18, backgroundColor:"rgba(255,255,255,.15)" }}/>
        <div style={{ textAlign:"right" }}>
          <div style={{ color:"#fff", fontWeight:700, fontSize:"0.68rem" }}>13:45 · qui, 30/01/2026</div>
          <div style={{ color:"rgba(255,255,255,.35)", fontSize:"0.5rem" }}>atualizado agora · {totalLojas} lojas</div>
        </div>
      </div>

      {/* ══ 6 KPI CARDS ══ */}
      <div style={{ flexShrink:0, display:"flex", gap:7, padding:"8px 14px" }}>
        {[
          { label:"Ocp Geral",          value:`${avgOcp}%`,       sub:ocpLabel(avgOcp),           accentColor:ocpColor(avgOcp),                          info:"Média ponderada de % Ocupação de todas as lojas no momento atual." },
          { label:"Regionais Críticas", value:`${regCriticas}`,   sub:"de 8 regionais ≥ 100%",    accentColor:regCriticas>0?C.crimson:C.limeGreen,       info:"Número de regionais com taxa de ocupação média igual ou superior a 100%." },
          { label:"Lojas Críticas",     value:`${totalCriticas}`, sub:`≥ 100% · de ${totalLojas}`,accentColor:C.crimson,                                 info:"Lojas operando acima da capacidade máxima instalada neste intervalo." },
          { label:"Lojas em Atenção",   value:`${totalAtencao}`,  sub:"80 – 99% capacidade",      accentColor:C.hotPink,                                 info:"Lojas entre 80% e 99% de ocupação — risco iminente de atingir nível crítico." },
          { label:"TMA Médio",          value:fmtTma(avgTma),     sub:"tempo médio atendimento",  accentColor:tmaColor(avgTma),                          info:"Tempo Médio de Atendimento — média ponderada entre todas as regionais ativas." },
          { label:"Abandono Geral",     value:`${avgAbn}%`,       sub:"clientes que desistiram",  accentColor:abnColor(avgAbn),                          info:"Percentual médio de clientes que saíram da fila antes de serem atendidos." },
        ].map(k => (
          <div key={k.label} style={{ flex:1, minWidth:0 }}>
            <SharedKpiCard
              label={k.label}
              value={k.value}
              sub={k.sub}
              accentColor={k.accentColor}
              info={k.info}
            />
          </div>
        ))}
      </div>

      {/* ══ MEIO: 2 painéis ══ */}
      <div style={{ flex:1, minHeight:0, display:"flex", gap:8, padding:"0 14px 8px" }}>

        {/* ── Ranking Regional ── */}
        <div style={{
          flex:"0 0 57%",
          backgroundColor:"#fff", borderRadius:13,
          border:`1px solid ${C.deepPurple}10`,
          display:"flex", flexDirection:"column",
          overflow:"hidden",
        }}>
          {/* cabeçalho */}
          <div style={{ flexShrink:0, padding:"7px 14px", borderBottom:`1px solid ${C.deepPurple}08`, display:"flex", alignItems:"center" }}>
            <span style={{ flex:1, fontSize:"0.6rem", fontWeight:900, color:C.eggplant, textTransform:"uppercase" as const, letterSpacing:"0.07em" }}>
              Ranking de Regionais
            </span>
            <ChartInfo
              title="Ranking de Regionais"
              text="Regionais ordenadas por % Ocupação (maior → menor). A barra horizontal representa o gap em relação à regional com maior ocupação. Cores: Crítico ≥100% · Atenção 80–99% · Ideal 61–80%."
              position="right"
            />
            {[
              { l:"% OCP",   w:46 },
              { l:"FLUXO",   w:42 },
              { l:"TMA",     w:52 },
              { l:"ABANDONO",w:60 },
              { l:"VS D-1",  w:40 },
            ].map(col => (
              <span key={col.l} style={{ width:col.w, flexShrink:0, textAlign:"right", fontSize:"0.43rem", fontWeight:800, textTransform:"uppercase" as const, letterSpacing:"0.06em", color:"#A6A6A6" }}>
                {col.l}
              </span>
            ))}
          </div>

          {/* linhas */}
          <div style={{ flex:1, minHeight:0, padding:"5px 14px", display:"flex", flexDirection:"column", justifyContent:"space-around" }}>
            {REGIONAIS.map((r, i) => {
              const color  = ocpColor(r.ocp);
              const isCrit = r.ocp >= 100;
              const isAtt  = r.ocp >= 80 && r.ocp < 100;
              return (
                <div key={r.id} style={{
                  display:"flex", alignItems:"center", gap:7,
                  padding:"3px 5px", borderRadius:8,
                  backgroundColor: isCrit ? `${C.crimson}07` : "transparent",
                  borderLeft:`3px solid ${isCrit || isAtt ? color : "transparent"}`,
                }}>
                  <div style={{
                    width:18, height:18, borderRadius:"50%", flexShrink:0,
                    backgroundColor: i < 2 ? color : `${color}18`,
                    color: i < 2 ? "#fff" : color,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:"0.51rem", fontWeight:900,
                  }}>{i + 1}</div>
                  <span style={{ width:84, flexShrink:0, fontSize:"0.65rem", fontWeight:700, color: isCrit ? C.crimson : C.eggplant, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" as const }}>{r.name}</span>
                  <div style={{ flex:1, height:9, borderRadius:99, backgroundColor:`${color}15`, overflow:"hidden", position:"relative" }}>
                    <div style={{ height:"100%", width:`${(r.ocp / maxOcp) * 100}%`, backgroundColor:color, borderRadius:99 }}/>
                    <div style={{ position:"absolute", left:`${(100 / maxOcp) * 100}%`, top:0, bottom:0, width:1.5, backgroundColor:`${C.charcoal}40` }}/>
                  </div>
                  <span style={{ width:46, textAlign:"right", flexShrink:0, fontSize:"0.85rem", fontWeight:900, color }}>{r.ocp}%</span>
                  <span style={{ width:42, textAlign:"right", flexShrink:0, fontSize:"0.66rem", fontWeight:700, color:C.purpleChart }}>{r.vol}</span>
                  <span style={{ width:52, textAlign:"right", flexShrink:0, fontSize:"0.66rem", fontWeight:800, color:tmaColor(r.tma) }}>{fmtTma(r.tma)}</span>
                  <span style={{ width:60, textAlign:"right", flexShrink:0, fontSize:"0.66rem", fontWeight:800, color:abnColor(r.abn) }}>{r.abn.toFixed(1)}%</span>
                  <span style={{ width:40, textAlign:"right", flexShrink:0, fontSize:"0.58rem", fontWeight:800, color: r.trend > 0 ? C.hotPink : C.limeGreen }}>
                    {r.trend > 0 ? "↑" : "↓"}{Math.abs(r.trend).toFixed(1)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* legenda */}
          <div style={{ flexShrink:0, padding:"4px 14px", borderTop:`1px solid ${C.deepPurple}06`, display:"flex", gap:12, alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:4 }}>
              <div style={{ width:13, height:1.5, backgroundColor:`${C.charcoal}40` }}/>
              <span style={{ fontSize:"0.45rem", color:"#A6A6A6" }}>= 100%</span>
            </div>
            {[{ c:C.crimson,l:"Crít." },{ c:C.hotPink,l:"Aten." },{ c:C.orange,l:"Ideal" }].map(({ c, l }) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:3 }}>
                <div style={{ width:7, height:7, borderRadius:2, backgroundColor:c }}/>
                <span style={{ fontSize:"0.45rem", color:"#A6A6A6" }}>{l}</span>
              </div>
            ))}
            <span style={{ marginLeft:"auto", fontSize:"0.44rem", color:"#A6A6A6" }}>TMA e Abandono: cor = severidade</span>
          </div>
        </div>

        {/* ── Top / Bottom Lojas ── */}
        <div style={{
          flex:1,
          backgroundColor:"#fff", borderRadius:13,
          border:`1.5px solid ${C.deepPurple}12`,
          overflow:"hidden",
        }}>
          <LojaPanel/>
        </div>
      </div>

      {/* ══ ESCADINHA DE OCUPAÇÃO ══ */}
      <div style={{
        flexShrink:0,
        backgroundColor:"#fff",
        margin:"0 14px 12px",
        borderRadius:13,
        border:`1px solid ${C.deepPurple}10`,
        height:172,
        display:"flex", flexDirection:"column",
        overflow:"hidden",
      }}>
        {/* header da escadinha */}
        <div style={{
          flexShrink:0,
          padding:"7px 16px 4px",
          display:"flex", alignItems:"center", gap:10,
          borderBottom:`1px solid ${C.deepPurple}07`,
        }}>
          {/* ícone + título */}
          <div style={{ display:"flex", alignItems:"center", gap:7 }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="0" y="9" width="3" height="4" rx="1" fill={C.purpleChart}/>
              <rect x="4" y="6" width="3" height="7" rx="1" fill={C.purpleChart}/>
              <rect x="8" y="3" width="3" height="10" rx="1" fill={C.hotPink}/>
              <rect x="12" y="1" width="1" height="12" rx="0.5" fill={C.crimson} opacity="0.5"/>
            </svg>
            <span style={{ fontSize:"0.68rem", fontWeight:900, color:C.eggplant, textTransform:"uppercase" as const, letterSpacing:"0.07em" }}>
              Escadinha de Ocupação
            </span>
          </div>
          <span style={{ fontSize:"0.52rem", color:"#A6A6A6" }}>% Ocp Total · intervalos de 15min</span>
          <ChartInfo
            title="Escadinha de Ocupação"
            text="Cada barra = 1 intervalo de 15 min. A cor segue a escala de 6 níveis da Vivo. A linha ⚡AGORA marca o intervalo atual. Linhas de referência: —— 80% (Atenção) e - - 100% (Crítico)."
            position="right"
          />

          {/* legenda zonas */}
          <div style={{ marginLeft:"auto", display:"flex", gap:10, alignItems:"center" }}>
            {[
              { c:C.limeGreen, l:"≤40%"  },
              { c:C.amber,     l:"41–60%" },
              { c:C.orange,    l:"61–80%" },
              { c:C.hotPink,   l:"81–99%" },
              { c:C.crimson,   l:"≥100%"  },
            ].map(({ c, l }) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:3 }}>
                <div style={{ width:9, height:9, borderRadius:2, backgroundColor:c }}/>
                <span style={{ fontSize:"0.44rem", color:"#A6A6A6" }}>{l}</span>
              </div>
            ))}
            <div style={{ width:1, height:12, backgroundColor:`${C.deepPurple}15` }}/>
            <div style={{ display:"flex", alignItems:"center", gap:3 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", border:`2px solid ${C.eggplant}` }}/>
              <span style={{ fontSize:"0.44rem", color:C.eggplant, fontWeight:700 }}>AGORA</span>
            </div>
          </div>
        </div>

        {/* chart */}
        <div style={{ flex:1, minHeight:0, padding:"0 6px 0 0" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ESCADINHA}
              margin={{ top: 18, right: 8, left: -30, bottom: 2 }}
              barCategoryGap="18%"
            >
              <CartesianGrid strokeDasharray="2 3" stroke={`${C.deepPurple}08`} vertical={false}/>
              <ReferenceLine y={100} stroke={C.crimson} strokeDasharray="4 3" strokeWidth={1.5}/>
              <ReferenceLine y={80}  stroke={C.hotPink} strokeDasharray="3 3" strokeWidth={1}/>

              <XAxis
                dataKey="iv"
                tick={(props) => {
                  const { x, y, payload, index } = props;
                  const isNow = payload.value === NOW_IV;
                  const color = isNow ? C.eggplant : "#A6A6A6";
                  const fw    = isNow ? "900" : "600";
                  return (
                    <text x={x} y={y + 10} textAnchor="middle" fill={color} fontSize={8} fontWeight={fw} fontFamily="Segoe UI, Arial, sans-serif">
                      {payload.value}
                    </text>
                  );
                }}
                axisLine={false} tickLine={false} interval={0}
              />
              <YAxis
                domain={[0, 110]} tickCount={5}
                tick={{ fontSize:7, fill:"#C0C0C0" }}
                axisLine={false} tickLine={false}
                tickFormatter={(v: number) => `${v}%`}
              />
              <Tooltip content={<EscadinhaTooltip/>} cursor={{ fill:`${C.deepPurple}06` }}/>

              <Bar dataKey="ocp" radius={[4, 4, 0, 0]}>
                <LabelList content={<EscadinhaLabel/>}/>
                {ESCADINHA.map((entry, i) => {
                  const isNow  = entry.iv === NOW_IV;
                  const color  = ocpColor(entry.ocp);
                  return (
                    <Cell
                      key={`cell-${i}`}
                      fill={color}
                      stroke={isNow ? C.eggplant : "none"}
                      strokeWidth={isNow ? 2 : 0}
                      opacity={isNow ? 1 : 0.82}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}