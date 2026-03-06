import { useState, useMemo } from "react";
import {
  ChevronDown, Calendar, Clock, BarChart2,
  TrendingUp, AlertCircle, ArrowUpDown, Timer,
} from "lucide-react";
import { SharedKpiCard } from "./shared/SharedKpiCard";
import { ChartInfo } from "./shared/ChartInfo";
import { DashNavBar } from "./shared/DashNavBar";

/* ══════════════════════════════════════════════════════
   PALETA VIVO
══════════════════════════════════════════════════════ */
const C = {
  deepPurple:  "#660099",
  hotPink:     "#EB3C7D",
  crimson:     "#CC3D70",
  amber:       "#FFB84C",
  orange:      "#FF9900",
  sageGreen:   "#B2D682",
  limeGreen:   "#82D400",
  grayLight:   "#D1D1D1",
  grayMid:     "#A6A6A6",
  purpleChart: "#78009F",
  lavender:    "#B675CB",
  charcoal:    "#595959",
  eggplant:    "#380054",
};

/* ══════════════════════════════════════════════════════
   NOVA ESCALA DE OCUPAÇÃO (6 níveis)
   0%         → Livre          limeGreen
   1–40%      → Baixa          sageGreen
   41–60%     → Moderada       amber
   61–80%     → Ideal          orange
   81–99%     → Atenção        hotPink
   ≥ 100%     → Crítico ⚠️    crimson
══════════════════════════════════════════════════════ */
function getOcpColor(v: number | null): string {
  if (v === null) return C.grayLight;
  if (v === 0)   return C.limeGreen;
  if (v <= 40)   return C.sageGreen;
  if (v <= 60)   return C.amber;
  if (v <= 80)   return C.orange;
  if (v < 100)   return C.hotPink;
  return C.crimson;
}

const LEGEND = [
  { color: C.limeGreen, label: "0% livre"        },
  { color: C.sageGreen, label: "1–40% baixa"     },
  { color: C.amber,     label: "41–60% moderada" },
  { color: C.orange,    label: "61–80% ideal"    },
  { color: C.hotPink,   label: "81–99% atenção"  },
  { color: C.crimson,   label: "≥100% ⚠️"        },
];

/** Cor de texto para mapa de calor em fundo branco
 *  Começa no mesmo verde do limeGreen e vai até framboesa */
function heatTextColor(t: number): string {
  if (t <= 0)    return "#82D400";  // limeGreen — melhor
  if (t < 0.25)  return "#B2D682";  // sageGreen
  if (t < 0.5)   return C.amber;
  if (t < 0.75)  return C.orange;
  if (t < 0.9)   return C.hotPink;
  return C.crimson;
}

function norm(v: number, min: number, max: number) {
  return max === min ? 0 : Math.max(0, Math.min(1, (v - min) / (max - min)));
}
function parseMMSS(s: string): number {
  const [m, sc] = s.split(":").map(Number);
  return m * 60 + (sc || 0);
}
function secsToMMSS(s: number): string {
  const m  = Math.floor(s / 60);
  const sc = Math.round(s % 60);
  return `${String(m).padStart(2,"0")}:${String(sc).padStart(2,"0")}`;
}
function avgOf(arr: number[]): number {
  return arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 0;
}

/* ══════════════════════════════════════════════════════
   TYPES & DATA
══════════════════════════════════════════════════════ */
type StoreInfo = { id: string; entryOrder: number };
type Row = {
  interval: string;
  values:   Record<string, number | null>;
  ocpTotal: number | null;
  abn:      number | null;
  vol:      number | null;
  tma:      string | null;
  tme:      string | null;
};

const storesMeta: StoreInfo[] = [
  { id:"157634", entryOrder:3  },
  { id:"98499",  entryOrder:1  },
  { id:"92099",  entryOrder:2  },
  { id:"27990",  entryOrder:7  },
  { id:"159482", entryOrder:8  },
  { id:"113004", entryOrder:4  },
  { id:"65078",  entryOrder:5  },
  { id:"153546", entryOrder:6  },
  { id:"161427", entryOrder:9  },
  { id:"161859", entryOrder:10 },
  { id:"176629", entryOrder:11 },
  { id:"126029", entryOrder:12 },
];

const rawRows: Row[] = [
  { interval:"09:45", values:{157634:0,98499:null,92099:0,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:5,    abn:null,vol:null,tma:null,    tme:null    },
  { interval:"10:00", values:{157634:0,98499:null,92099:0,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:8,    abn:null,vol:null,tma:null,    tme:null    },
  { interval:"10:15", values:{157634:0,98499:null,92099:0,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:12,   abn:null,vol:null,tma:null,    tme:null    },
  { interval:"10:30", values:{157634:67,98499:null,92099:27,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:18.7,abn:0.0, vol:2,  tma:"12:30",tme:"00:15" },
  { interval:"10:45", values:{157634:67,98499:null,92099:93,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:25,  abn:0.0, vol:2,  tma:"35:20",tme:"25:10" },
  { interval:"11:00", values:{157634:80,98499:null,92099:100,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:32, abn:0.5, vol:1,  tma:"28:40",tme:"03:20" },
  { interval:"11:15", values:{157634:100,98499:null,92099:112,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:38,abn:1.0, vol:2,  tma:"32:10",tme:"04:50" },
  { interval:"11:30", values:{157634:13,98499:null,92099:108,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:45, abn:1.5, vol:2,  tma:"40:00",tme:"06:00" },
  { interval:"11:45", values:{157634:0,98499:null,92099:80,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:52,  abn:2.0, vol:3,  tma:"38:20",tme:"07:30" },
  { interval:"12:00", values:{157634:0,98499:0,92099:13,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:58,    abn:0.0, vol:1,  tma:"73:30",tme:"01:30" },
  { interval:"12:15", values:{157634:0,98499:53,92099:100,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:65,  abn:1.2, vol:1,  tma:"44:20",tme:"00:45" },
  { interval:"12:30", values:{157634:0,98499:100,92099:100,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:72, abn:2.5, vol:3,  tma:"50:10",tme:"08:20" },
  { interval:"12:45", values:{157634:0,98499:100,92099:100,27990:null,159482:null,113004:0,65078:0,153546:33,161427:null,161859:null,176629:null,126029:null}, ocpTotal:78,abn:3.0, vol:2,  tma:"48:00",tme:"10:20" },
  { interval:"13:00", values:{157634:0,98499:47,92099:100,27990:null,159482:null,113004:0,65078:0,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:82,  abn:1.2, vol:3,  tma:"24:00",tme:"05:00" },
  { interval:"13:15", values:{157634:0,98499:7,92099:73,27990:null,159482:null,113004:0,65078:33,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:85,   abn:2.8, vol:2,  tma:"08:00",tme:"00:30" },
  { interval:"13:30", values:{157634:0,98499:93,92099:0,27990:null,159482:null,113004:0,65078:87,153546:0,161427:null,161859:null,176629:null,126029:null}, ocpTotal:88,   abn:4.5, vol:4,  tma:"54:00",tme:"13:40" },
  { interval:"13:45", values:{157634:100,98499:100,92099:100,27990:null,159482:null,113004:80,65078:93,153546:87,161427:null,161859:null,176629:null,126029:null}, ocpTotal:94.3,abn:5.5,vol:7,tma:"52:30",tme:"18:00" },
  { interval:"14:00", values:{157634:87,98499:100,92099:93,27990:null,159482:null,113004:82,65078:80,153546:100,161427:null,161859:null,176629:null,126029:null}, ocpTotal:91.8,abn:3.2,vol:5,tma:"48:30",tme:"12:10" },
];

/* ══════════════════════════════════════════════════════
   CONSTANTES DE LAYOUT
══════════════════════════════════════════════════════ */
const BAR_W  = 16;   // largura fixa da barra (px) — igual em lojas e Total
const BAR_H  = 4;    // altura da barra (px)
const COL_CN = 72;   // largura mínima de cada coluna de loja

/* ══════════════════════════════════════════════════════
   CÉLULAS DA TABELA
══════════════════════════════════════════════════════ */

/** Loja: barra fixa + % */
function OcpBarCell({ val }: { val: number | null }) {
  if (val === null) return (
    <td style={{ padding:"3px 6px", textAlign:"center" }}>
      <span style={{ color:C.grayLight, fontSize:"0.58rem" }}>—</span>
    </td>
  );
  const over  = val >= 100;
  const color = getOcpColor(val);
  return (
    <td style={{ padding:"3px 6px" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:4 }}>
        <div style={{ width:BAR_W, height:BAR_H, borderRadius:99, backgroundColor:`${color}28`, overflow:"hidden", flexShrink:0 }}>
          <div style={{ width:`${Math.min(val,100)}%`, height:"100%", backgroundColor:color }} />
        </div>
        <span style={{ fontSize:"0.65rem", fontWeight:700, color, whiteSpace:"nowrap" }}>
          {val}%
        </span>
      </div>
    </td>
  );
}

/** Total consolidado — % Ocp: barra mesma largura + % */
function OcpTotalCell({ val }: { val: number | null }) {
  if (val === null) return (
    <td style={{ padding:"3px 4px", textAlign:"center" }}>
      <span style={{ color:C.grayLight, fontSize:"0.58rem" }}>—</span>
    </td>
  );
  const color = getOcpColor(val);
  return (
    <td style={{ padding:"3px 4px" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:3 }}>
        <div style={{ width:BAR_W, height:BAR_H, borderRadius:99, backgroundColor:`${color}22`, overflow:"hidden", flexShrink:0 }}>
          <div style={{ width:`${Math.min(val,100)}%`, height:"100%", backgroundColor:color }} />
        </div>
        <span style={{ fontSize:"0.7rem", fontWeight:900, color, whiteSpace:"nowrap", minWidth:36, textAlign:"left" }}>
          {val >= 100 ? "⚠️ " : ""}{val.toFixed(1)}%
        </span>
      </div>
    </td>
  );
}

/** Número puro com cor de calor — sem caixa, sem fundo */
function HeatNumCell({ display, t, mono, w=60 }: { display: string | null; t: number; mono?: boolean; w?: number }) {
  if (display === null) return (
    <td style={{ padding:"3px 4px", textAlign:"center" }}>
      <span style={{ color:C.grayLight, fontSize:"0.58rem" }}>—</span>
    </td>
  );
  return (
    <td style={{ padding:"3px 4px", textAlign:"center" }}>
      <span style={{ fontSize:"0.68rem", fontWeight:700, color:heatTextColor(t), fontFamily: mono ? "monospace" : "inherit" }}>
        {display}
      </span>
    </td>
  );
}

/** FilterPill light */
function FilterPill({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
      <span style={{ fontSize:"0.5rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.09em" }}>{label}</span>
      <button style={{
        display:"flex", alignItems:"center", gap:5, borderRadius:7,
        border:`1px solid ${C.deepPurple}18`, padding:"3px 8px",
        fontSize:"0.67rem", fontWeight:600, color:C.charcoal,
        backgroundColor:"#fff", cursor:"pointer", whiteSpace:"nowrap",
      }}>
        {icon && <span style={{ color:C.deepPurple }}>{icon}</span>}
        {value}
        <ChevronDown size={9} color={C.deepPurple} />
      </button>
    </div>
  );
}

function ToggleGroup<T extends string>({
  label, options, value, onChange,
}: { label:string; options:[T,string][]; value:T; onChange:(v:T)=>void }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
      <span style={{ fontSize:"0.5rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.09em" }}>{label}</span>
      <div style={{ display:"flex", borderRadius:7, overflow:"hidden", border:`1px solid ${C.deepPurple}18` }}>
        {options.map(([v,l])=>(
          <button key={v} onClick={()=>onChange(v)} style={{
            padding:"3px 10px", fontSize:"0.67rem", fontWeight:700, border:"none", cursor:"pointer",
            backgroundColor: value===v ? C.deepPurple : "#fff",
            color: value===v ? "#fff" : C.charcoal,
          }}>{l}</button>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════ */
export function DashboardV4({ onNavigate }: { onNavigate?: (v: string) => void }) {
  const [sortMode,  setSortMode]  = useState<"numeric"|"entry">("numeric");
  const [showCrit,  setShowCrit]  = useState(false);
  const [activeAgg, setActiveAgg] = useState<"acumulado"|"DU">("acumulado");

  const sortedStores = useMemo(() =>
    [...storesMeta].sort((a,b) =>
      sortMode === "numeric" ? a.id.localeCompare(b.id) : a.entryOrder - b.entryOrder
    ), [sortMode]);

  /* ─ Ranges para calor ─ */
  const abnVals  = rawRows.map(r=>r.abn).filter((v):v is number=>v!==null);
  const volVals  = rawRows.map(r=>r.vol).filter((v):v is number=>v!==null);
  const tmaVals  = rawRows.map(r=>r.tma?parseMMSS(r.tma):null).filter((v):v is number=>v!==null);
  const tmeVals  = rawRows.map(r=>r.tme?parseMMSS(r.tme):null).filter((v):v is number=>v!==null);

  const abnMin=Math.min(...abnVals), abnMax=Math.max(...abnVals);
  const volMin=Math.min(...volVals), volMax=Math.max(...volVals);
  const tmaMin=Math.min(...tmaVals), tmaMax=Math.max(...tmaVals);
  const tmeMin=Math.min(...tmeVals), tmeMax=Math.max(...tmeVals);

  /* ─ Globais KPI ─ */
  const ocpRows   = rawRows.filter(r=>r.ocpTotal!==null);
  const avgOcp    = avgOf(ocpRows.map(r=>r.ocpTotal!));
  const avgAbn    = avgOf(abnVals);
  const totalVol  = volVals.reduce((a,b)=>a+b,0);
  const avgTmaSec = avgOf(tmaVals);
  const avgTmeSec = avgOf(tmeVals);

  /* ─ Média de ocp por CN ─ */
  const ocpByCN = useMemo(() =>
    sortedStores.map(s => {
      const ns = rawRows.map(r=>r.values[s.id]).filter((v):v is number=>v!==null);
      return { id:s.id, mean: ns.length ? Math.round(avgOf(ns)) : null };
    }), [sortedStores]);

  /* ─ Separador de hora ─ */
  function hourOf(iv: string) { return iv.split(":")[0]; }
  function isSep(i: number)   { return i>0 && hourOf(rawRows[i].interval)!==hourOf(rawRows[i-1].interval); }

  const SEP_BG = "#d9c2ea";

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", backgroundColor:"#F5F4F8" }}>

      {/* ══════════════════ HEADER ══════════════════ */}
      <div style={{
        backgroundColor:"#fff",
        borderBottom:`1px solid ${C.deepPurple}12`,
        padding:"10px 18px 12px",
        boxShadow:`0 1px 10px ${C.deepPurple}07`,
      }}>
        {/* Título */}
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
          <div style={{ width:4, height:18, borderRadius:99, backgroundColor:C.deepPurple, flexShrink:0 }} />
          <span style={{ fontWeight:900, fontSize:"0.9rem", color:C.eggplant }}>
            Capacidade e Atendimento por Intervalo
          </span>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
            {onNavigate && <DashNavBar current="dashboardv4" onNavigate={onNavigate as any} theme="light"/>}
            <span style={{
              display:"inline-flex", alignItems:"center", gap:4,
              backgroundColor: C.purpleChart,
              color:"#fff",
              fontSize:"0.58rem", fontWeight:800,
              padding:"2px 9px", borderRadius:99,
              letterSpacing:"0.07em", textTransform:"uppercase",
            }}>
              v4
            </span>
            <span style={{ fontSize:"0.57rem", color:C.grayMid, whiteSpace:"nowrap" }}>30/01/2026</span>
          </div>
        </div>

        {/* Filtros + ações */}
        <div style={{ display:"flex", alignItems:"flex-end", gap:8, flexWrap:"wrap", marginBottom:12 }}>
          <FilterPill label="Mês / Ano"  value="2026 + jan" />
          <FilterPill label="Dia Semana" value="Todos" />
          <FilterPill label="Tipo Dia"   value="dia útil" />
          <FilterPill label="Data"       value="30/01/26" icon={<Calendar size={9}/>} />
          <FilterPill label="Intervalo"  value="30/01 – 30/01" icon={<Calendar size={9}/>} />
          <ToggleGroup label="Agregação" options={[["acumulado","Acumulado"],["DU","DU"]]} value={activeAgg} onChange={setActiveAgg} />
          <ToggleGroup label="Ordem CNs" options={[["numeric","Numérica"],["entry","Entrada"]]} value={sortMode} onChange={setSortMode} />
          <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
            <span style={{ fontSize:"0.5rem", color:"transparent" }}>.</span>
            <button onClick={()=>setShowCrit(!showCrit)} style={{
              display:"flex", alignItems:"center", gap:5,
              padding:"3px 10px", borderRadius:7,
              border:`1px solid ${showCrit ? C.crimson : C.deepPurple+"18"}`,
              backgroundColor: showCrit ? C.crimson : "#fff",
              color: showCrit ? "#fff" : C.grayMid,
              fontSize:"0.67rem", fontWeight:700, cursor:"pointer",
            }}>
              <AlertCircle size={11}/> &gt;80%
            </button>
          </div>
        </div>

        {/* BIG NUMBERS globais */}
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {[
            { label:"% Ocp Total",  value:`${avgOcp.toFixed(1)}%`, accentColor:getOcpColor(avgOcp),   info:"Média da taxa de ocupação de todos os intervalos e lojas exibidos no filtro ativo." },
            { label:"% Abn",        value:`${avgAbn.toFixed(1)}%`,  accentColor:heatTextColor(norm(avgAbn,abnMin,abnMax)), info:"Percentual médio de abandono: clientes que retiraram senha mas saíram antes de ser atendidos." },
            { label:"Volume Total", value:`${totalVol}`,             accentColor:C.purpleChart,         info:"Soma total de atendimentos realizados em todos os intervalos e lojas do filtro." },
            { label:"TMA (média)",  value:secsToMMSS(avgTmaSec),    accentColor:heatTextColor(norm(avgTmaSec,tmaMin,tmaMax)), info:"Tempo Médio de Atendimento — média entre todos os intervalos com dados disponíveis." },
            { label:"TME (média)",  value:secsToMMSS(avgTmeSec),    accentColor:heatTextColor(norm(avgTmeSec,tmeMin,tmeMax)), info:"Tempo Médio de Espera — tempo médio desde a retirada da senha até iniciar o atendimento." },
          ].map(k => (
            <div key={k.label} style={{ flex:1, minWidth:95 }}>
              <SharedKpiCard
                label={k.label}
                value={k.value}
                accentColor={k.accentColor}
                info={k.info}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════ TABELA ══════════════════ */}
      <div style={{ flex:1, overflow:"auto", padding:"10px 14px 20px" }}>

        {/* Legenda acima da tabela */}
        <div style={{
          display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10,
          padding:"7px 14px",
          backgroundColor:"#fff",
          border:`1px solid ${C.deepPurple}10`,
          borderBottom:`1px solid ${C.deepPurple}09`,
          borderRadius:"12px 12px 0 0",
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
            <span style={{ fontSize:"0.5rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.08em", marginRight:2 }}>
              % Ocupação:
            </span>
            {LEGEND.map((l,i)=>(
              <div key={l.label} style={{ display:"flex", alignItems:"center", gap:3 }}>
                <div style={{ width:7, height:7, borderRadius:"50%", backgroundColor:l.color }}/>
                <span style={{ fontSize:"0.56rem", fontWeight:600, color:C.charcoal }}>{l.label}</span>
                {i < LEGEND.length-1 && <span style={{ color:C.grayLight, fontSize:"0.65rem" }}>·</span>}
              </div>
            ))}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <span style={{ fontSize:"0.5rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.08em" }}>
              Calor (Abn/Vol/TMA/TME):
            </span>
            {(["#82D400","#B2D682",C.amber,C.orange,C.hotPink,C.crimson] as string[]).map((clr,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:2 }}>
                <div style={{ width:10, height:10, borderRadius:2, backgroundColor:clr }}/>
              </div>
            ))}
            <ChartInfo
              title="Tabela de Intervalos"
              text={"Cada célula = 1 intervalo de 15min × 1 loja.\n\n% OCP: cor de 6 níveis (Vivo)\nAbn / Vol / TMA / TME: escala de calor do verde (melhor) ao vermelho (pior)\n— = sem dados naquele intervalo"}
              position="left"
            />
          </div>
        </div>

        {/* Tabela */}
        <div style={{
          backgroundColor:"#fff",
          borderRadius:"0 0 12px 12px",
          border:`1px solid ${C.deepPurple}10`,
          borderTop:"none",
          boxShadow:`0 2px 16px ${C.deepPurple}06`,
          overflow:"hidden",
        }}>
          <div style={{ overflowX:"auto" }}>
            <table style={{ borderCollapse:"collapse", width:"100%", tableLayout:"fixed", minWidth: 62 + sortedStores.length * COL_CN + 280 }}>
              <colgroup>
                <col style={{ width:82 }} />
                {sortedStores.map(s=> <col key={s.id} />)}
                <col style={{ width:3 }} />
                <col style={{ width:88 }} />
                <col style={{ width:52 }} />
                <col style={{ width:46 }} />
                <col style={{ width:58 }} />
                <col style={{ width:58 }} />
              </colgroup>

              {/* ─ THEAD ─ */}
              <thead style={{ position:"sticky", top:0, zIndex:20 }}>
                {/* Linha 1: grupos */}
                <tr style={{ backgroundColor: C.purpleChart }}>
                  <th rowSpan={3} style={{
                    position:"sticky", left:0, zIndex:22,
                    backgroundColor: C.purpleChart,
                    padding:"6px 10px", textAlign:"center", verticalAlign:"middle",
                    borderRight:`2px solid rgba(255,255,255,0.15)`,
                  }}>
                    <span style={{ color:"rgba(255,255,255,0.7)", fontSize:"0.5rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.1em" }}>INTERVALO</span>
                  </th>
                  <th colSpan={sortedStores.length} style={{
                    padding:"5px 8px", textAlign:"center",
                  }}>
                    <span style={{ color:"rgba(255,255,255,0.9)", fontSize:"0.55rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.1em" }}>
                      % Ocupação por Loja (CN)
                    </span>
                  </th>
                  {/* separador */}
                  <th rowSpan={3} style={{ backgroundColor: SEP_BG, padding:0, width:3 }} />
                  <th colSpan={5} style={{ padding:"5px 8px", textAlign:"center" }}>
                    <span style={{ color:"rgba(255,255,255,0.9)", fontSize:"0.55rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.1em" }}>
                      Total Consolidado
                    </span>
                  </th>
                </tr>

                {/* Linha 2: IDs */}
                <tr style={{ backgroundColor: C.purpleChart }}>
                  {sortedStores.map(s=>(
                    <th key={s.id} style={{ padding:"4px 6px 1px", textAlign:"center" }}>
                      <span style={{ color:"rgba(255,255,255,0.85)", fontSize:"0.56rem", fontWeight:700 }}>{s.id}</span>
                    </th>
                  ))}
                  {/* separador já coberto pelo rowSpan */}
                  {[
                    { key:"ocp", label:"% Ocp Total" },
                    { key:"abn", label:"% Abn"        },
                    { key:"vol", label:"Volume"        },
                    { key:"tma", label:"TMA"           },
                    { key:"tme", label:"TME"           },
                  ].map(col=>(
                    <th key={col.key} style={{ padding:"4px 8px 1px", textAlign:"center" }}>
                      <span style={{ color:"rgba(255,255,255,0.85)", fontSize:"0.56rem", fontWeight:700, whiteSpace:"nowrap" }}>{col.label}</span>
                    </th>
                  ))}
                </tr>

                {/* Linha 3: % médio por CN */}
                <tr style={{ backgroundColor: C.purpleChart, borderBottom:`2px solid rgba(255,255,255,0.12)` }}>
                  {ocpByCN.map(cn=>{
                    const color = cn.mean !== null ? getOcpColor(cn.mean) : "rgba(255,255,255,0.3)";
                    return (
                      <th key={cn.id} style={{ padding:"1px 6px 6px", textAlign:"center" }}>
                        {cn.mean !== null ? (
                          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                            <span style={{ fontSize:"0.7rem", fontWeight:900, color }}>{cn.mean}%</span>
                            <div style={{ width:BAR_W, height:BAR_H, borderRadius:99, backgroundColor:`rgba(255,255,255,0.2)`, overflow:"hidden" }}>
                              <div style={{ width:`${Math.min(cn.mean,100)}%`, height:"100%", backgroundColor:color }} />
                            </div>
                          </div>
                        ) : (
                          <span style={{ fontSize:"0.55rem", color:"rgba(255,255,255,0.25)" }}>—</span>
                        )}
                      </th>
                    );
                  })}
                  {/* separador já coberto pelo rowSpan */}
                  {[0,1,2,3,4].map(i=>(
                    <th key={i} style={{ padding:"1px 8px 6px" }} />
                  ))}
                </tr>
              </thead>

              {/* ─ TBODY ─ */}
              <tbody>
                {rawRows.map((row, ri) => {
                  const crit  = showCrit && row.ocpTotal!==null && row.ocpTotal >= 80;
                  const alt   = ri % 2 !== 0;
                  const sep   = isSep(ri);

                  const tSec   = row.tma ? parseMMSS(row.tma) : null;
                  const tmeSec = row.tme ? parseMMSS(row.tme) : null;

                  const tAbn = row.abn!==null ? norm(row.abn,  abnMin, abnMax) : 0;
                  const tVol = row.vol!==null ? norm(row.vol,  volMin, volMax) : 0;
                  const tTma = tSec!==null    ? norm(tSec,     tmaMin, tmaMax) : 0;
                  const tTme = tmeSec!==null  ? norm(tmeSec,   tmeMin, tmeMax) : 0;

                  const rowBg = crit ? "#FFF0F5" : alt ? "#FAFAFA" : "#fff";

                  return (
                    <tr key={row.interval} style={{
                      backgroundColor: rowBg,
                      borderLeft: crit ? `3px solid ${C.crimson}` : "3px solid transparent",
                      borderTop: sep ? `2px solid ${C.grayLight}` : `1px solid ${C.deepPurple}07`,
                    }}>
                      {/* Intervalo */}
                      <td style={{
                        position:"sticky", left:0, zIndex:5,
                        backgroundColor: rowBg,
                        padding:"5px 10px",
                        borderRight:`1px solid ${C.deepPurple}10`,
                        whiteSpace:"nowrap",
                        textAlign:"center",
                      }}>
                        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:4 }}>
                          {sep && <div style={{ width:3, height:3, borderRadius:"50%", backgroundColor:C.lavender, flexShrink:0 }} />}
                          <span style={{
                            fontSize:"0.7rem", fontFamily:"monospace", fontWeight: sep ? 900 : 600,
                            color: sep ? C.deepPurple : C.charcoal,
                          }}>
                            {row.interval}
                          </span>
                        </div>
                      </td>

                      {/* Lojas */}
                      {sortedStores.map(s=>(
                        <OcpBarCell key={s.id} val={row.values[s.id]??null} />
                      ))}

                      {/* separador */}
                      <td style={{ backgroundColor: SEP_BG, padding:0, width:3 }} />

                      {/* % Ocp Total */}
                      <OcpTotalCell val={row.ocpTotal} />

                      {/* % Abn */}
                      <HeatNumCell display={row.abn!==null?`${row.abn.toFixed(1)}%`:null} t={tAbn} />

                      {/* Volume */}
                      <HeatNumCell display={row.vol!==null?`${row.vol}`:null} t={tVol} />

                      {/* TMA */}
                      <HeatNumCell display={row.tma} t={tTma} mono />

                      {/* TME */}
                      <HeatNumCell display={row.tme} t={tTme} mono />
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}