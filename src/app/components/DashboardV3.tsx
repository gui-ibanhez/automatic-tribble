import { useState, useMemo } from "react";
import {
  ChevronDown, Calendar, Clock, BarChart2,
  Users, TrendingUp, AlertCircle, Timer, ArrowUpDown,
} from "lucide-react";

/* ══════════════════════════════════════════════════════════════════
   PALETA VIVO
══════════════════════════════════════════════════════════════════ */
const C = {
  deepPurple:  "#660099",
  hotPink:     "#EB3C7D",
  violet:      "#BD4AFF",
  eggplant:    "#380054",
  babyPink:    "#FF96B2",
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
};

/* ══════════════════════════════════════════════════════════════════
   HELPERS DE COR
══════════════════════════════════════════════════════════════════ */
/** Escala fixa de ocupação */
function getOcpColor(v: number | null): string {
  if (v === null) return C.grayLight;
  if (v === 0)   return C.limeGreen;
  if (v <= 40)   return C.sageGreen;
  if (v <= 79)   return C.amber;
  if (v <= 89)   return C.orange;
  if (v < 100)   return C.hotPink;
  return C.crimson;
}

function hexToRgb(h: string) {
  const r = parseInt(h.slice(1,3),16);
  const g = parseInt(h.slice(3,5),16);
  const b = parseInt(h.slice(5,7),16);
  return [r,g,b] as [number,number,number];
}
function lerp(a:[number,number,number], b:[number,number,number], t:number) {
  return `rgb(${Math.round(a[0]+(b[0]-a[0])*t)},${Math.round(a[1]+(b[1]-a[1])*t)},${Math.round(a[2]+(b[2]-a[2])*t)})`;
}

/**
 * Mapa de calor genérico: branco → âmbar → framboesa.
 * t = 0..1  (normalizado: 0=mínimo, 1=máximo do conjunto)
 */
function heatBg(t: number): string {
  if (t <= 0) return "#f8f8f8";
  const white  = hexToRgb("#ffffff");
  const amber  = hexToRgb(C.amber);
  const crimson= hexToRgb(C.crimson);
  if (t < 0.5) return lerp(white, amber, t * 2);
  return lerp(amber, crimson, (t - 0.5) * 2);
}
function heatText(t: number): string { return t > 0.55 ? "#fff" : C.charcoal; }

/** normaliza um valor dentro de um range */
function norm(v: number, min: number, max: number) {
  return max === min ? 0 : Math.max(0, Math.min(1, (v - min) / (max - min)));
}

function parseMMSS(s: string): number {
  const [m, sec] = s.split(":").map(Number);
  return m * 60 + (sec || 0);
}
function secsToMMSS(s: number): string {
  const m = Math.floor(s / 60);
  const sc= Math.round(s % 60);
  return `${String(m).padStart(2,"0")}:${String(sc).padStart(2,"0")}`;
}

/* ══════════════════════════════════════════════════════════════════
   TYPES & DATA
══════════════════════════════════════════════════════════════════ */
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
  { interval:"09:45", values:{157634:0,   98499:null, 92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:5,    abn:null, vol:null, tma:null,    tme:null    },
  { interval:"10:00", values:{157634:0,   98499:null, 92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:8,    abn:null, vol:null, tma:null,    tme:null    },
  { interval:"10:15", values:{157634:0,   98499:null, 92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:12,   abn:null, vol:null, tma:null,    tme:null    },
  { interval:"10:30", values:{157634:67,  98499:null, 92099:27,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:18.7, abn:0.0,  vol:2,    tma:"12:30", tme:"00:15" },
  { interval:"10:45", values:{157634:67,  98499:null, 92099:93,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:25,   abn:0.0,  vol:2,    tma:"35:20", tme:"25:10" },
  { interval:"11:00", values:{157634:80,  98499:null, 92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:32,   abn:0.5,  vol:1,    tma:"28:40", tme:"03:20" },
  { interval:"11:15", values:{157634:100, 98499:null, 92099:112, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:38,   abn:1.0,  vol:2,    tma:"32:10", tme:"04:50" },
  { interval:"11:30", values:{157634:13,  98499:null, 92099:108, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:45,   abn:1.5,  vol:2,    tma:"40:00", tme:"06:00" },
  { interval:"11:45", values:{157634:0,   98499:null, 92099:80,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:52,   abn:2.0,  vol:3,    tma:"38:20", tme:"07:30" },
  { interval:"12:00", values:{157634:0,   98499:0,    92099:13,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:58,   abn:0.0,  vol:1,    tma:"73:30", tme:"01:30" },
  { interval:"12:15", values:{157634:0,   98499:53,   92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:65,   abn:1.2,  vol:1,    tma:"44:20", tme:"00:45" },
  { interval:"12:30", values:{157634:0,   98499:100,  92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:72,   abn:2.5,  vol:3,    tma:"50:10", tme:"08:20" },
  { interval:"12:45", values:{157634:0,   98499:100,  92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:33, 161427:null,161859:null,176629:null,126029:null}, ocpTotal:78,   abn:3.0,  vol:2,    tma:"48:00", tme:"10:20" },
  { interval:"13:00", values:{157634:0,   98499:47,   92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:82,   abn:1.2,  vol:3,    tma:"24:00", tme:"05:00" },
  { interval:"13:15", values:{157634:0,   98499:7,    92099:73,  27990:null,159482:null,113004:0,  65078:33, 153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:85,   abn:2.8,  vol:2,    tma:"08:00", tme:"00:30" },
  { interval:"13:30", values:{157634:0,   98499:93,   92099:0,   27990:null,159482:null,113004:0,  65078:87, 153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:88,   abn:4.5,  vol:4,    tma:"54:00", tme:"13:40" },
  { interval:"13:45", values:{157634:100, 98499:100,  92099:100, 27990:null,159482:null,113004:80, 65078:93, 153546:87, 161427:null,161859:null,176629:null,126029:null}, ocpTotal:94.3, abn:5.5,  vol:7,    tma:"52:30", tme:"18:00" },
  { interval:"14:00", values:{157634:87,  98499:100,  92099:93,  27990:null,159482:null,113004:82, 65078:80, 153546:100,161427:null,161859:null,176629:null,126029:null}, ocpTotal:91.8, abn:3.2,  vol:5,    tma:"48:30", tme:"12:10" },
];

/* ══════════════════════════════════════════════════════════════════
   CELL: barra + % (estilo imagem 1)
══════════════════════════════════════════════════════════════════ */
function OcpBarCell({ val }: { val: number | null }) {
  const empty = val === null;
  const over  = !empty && val! > 100;
  const color = getOcpColor(empty ? null : Math.min(val!, 100));
  return (
    <td style={{ padding:"3px 8px", minWidth:90 }}>
      {empty ? (
        <span style={{ color:C.grayLight, fontSize:"0.65rem" }}>—</span>
      ) : (
        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
          {/* Barra */}
          <div style={{ flex:1, maxWidth:52, height:4, borderRadius:99, backgroundColor:`${color}28`, overflow:"hidden" }}>
            <div style={{ width:`${Math.min(val!,100)}%`, height:"100%", backgroundColor:color, borderRadius:99 }} />
          </div>
          {/* % texto */}
          <span style={{ fontSize:"0.68rem", fontWeight:700, color: over ? C.orange : color, whiteSpace:"nowrap" }}>
            {over && "⚠️ "}{val}%
          </span>
        </div>
      )}
    </td>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CELL: % Ocp Total com barra (col. resumo)
══════════════════════════════════════════════════════════════════ */
function OcpTotalCell({ val }: { val: number | null }) {
  if (val === null) return <td style={{ padding:"3px 10px", textAlign:"center" }}><span style={{ color:C.grayLight, fontSize:"0.65rem" }}>—</span></td>;
  const color = getOcpColor(val);
  return (
    <td style={{ padding:"3px 10px", textAlign:"center" }}>
      <div style={{ display:"flex", alignItems:"center", gap:5 }}>
        <div style={{ flex:1, height:4, borderRadius:99, backgroundColor:`${color}28`, overflow:"hidden" }}>
          <div style={{ width:`${Math.min(val,100)}%`, height:"100%", backgroundColor:color, borderRadius:99 }} />
        </div>
        <span style={{ fontSize:"0.74rem", fontWeight:900, color, minWidth:36, textAlign:"right" }}>{val.toFixed(1)}%</span>
      </div>
    </td>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CELL: mapa de calor (número puro)
══════════════════════════════════════════════════════════════════ */
function HeatCell({ val, t, unit="" }: { val: number | null; t: number; unit?: string }) {
  if (val === null) return <td style={{ padding:"3px 10px", textAlign:"center" }}><span style={{ color:C.grayLight, fontSize:"0.65rem" }}>—</span></td>;
  const bg  = heatBg(t);
  const txt = heatText(t);
  return (
    <td style={{ padding:"3px 6px", textAlign:"center" }}>
      <span style={{
        display:"inline-block", borderRadius:6, padding:"2px 8px",
        backgroundColor: t > 0.08 ? bg : "transparent",
        fontSize:"0.72rem", fontWeight:700,
        color: t > 0.08 ? txt : C.charcoal,
        minWidth:38, textAlign:"center",
      }}>
        {unit === "time" ? val.toString() : `${typeof val === "number" && !Number.isInteger(val) ? val.toFixed(1) : val}${unit}`}
      </span>
    </td>
  );
}

/* ══════════════════════════════════════════════════════════════════
   FILTER PILL
══════════════════════════════════════════════════════════════════ */
function FilterPill({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span style={{ fontSize:"0.55rem", fontWeight:800, color:C.lavender, textTransform:"uppercase", letterSpacing:"0.08em" }}>{label}</span>
      <button className="flex items-center gap-1.5 rounded-lg border transition-colors"
        style={{ borderColor:`${C.lavender}40`, backgroundColor:"rgba(255,255,255,0.06)", padding:"4px 10px", fontSize:"0.7rem", fontWeight:600, color:"#fff" }}>
        {icon && <span style={{ color:C.lavender }}>{icon}</span>}
        {value}
        <ChevronDown size={10} color={C.lavender} />
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   BIG NUMBER KPI
══════════════════════════════════════════════════════════════════ */
function BigKpi({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="flex flex-col" style={{
      flex:1, minWidth:120, padding:"14px 16px",
      background:"rgba(255,255,255,0.04)",
      borderRadius:14,
      border:`1px solid rgba(255,255,255,0.08)`,
    }}>
      <span style={{ fontSize:"0.54rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.1em", color:"rgba(255,255,255,0.45)" }}>{label}</span>
      <span style={{ fontSize:"1.55rem", fontWeight:900, color, lineHeight:1.1, marginTop:4 }}>{value}</span>
      {sub && <span style={{ fontSize:"0.58rem", color:"rgba(255,255,255,0.35)", marginTop:2 }}>{sub}</span>}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   COMPONENTE PRINCIPAL
══════════════════════════════════════════════════════════════════ */
export function DashboardV3() {
  const [sortMode, setSortMode]     = useState<"numeric"|"entry">("numeric");
  const [showCrit, setShowCrit]     = useState(false);
  const [activeAgg, setActiveAgg]   = useState<"acumulado"|"DU">("acumulado");

  const sortedStores = useMemo(() =>
    [...storesMeta].sort((a,b) =>
      sortMode === "numeric" ? a.id.localeCompare(b.id) : a.entryOrder - b.entryOrder
    ), [sortMode]);

  /* ── Ranges para mapas de calor ── */
  const abnVals  = rawRows.map(r => r.abn).filter((v): v is number => v !== null);
  const volVals  = rawRows.map(r => r.vol).filter((v): v is number => v !== null);
  const tmaVals  = rawRows.map(r => r.tma ? parseMMSS(r.tma) : null).filter((v): v is number => v !== null);
  const tmeVals  = rawRows.map(r => r.tme ? parseMMSS(r.tme) : null).filter((v): v is number => v !== null);

  const abnMin = Math.min(...abnVals),  abnMax = Math.max(...abnVals);
  const volMin = Math.min(...volVals),  volMax = Math.max(...volVals);
  const tmaMin = Math.min(...tmaVals),  tmaMax = Math.max(...tmaVals);
  const tmeMin = Math.min(...tmeVals),  tmeMax = Math.max(...tmeVals);

  /* ── Globals para KPIs ── */
  const avgOcp    = rawRows.filter(r=>r.ocpTotal!==null).reduce((s,r)=>s+r.ocpTotal!,0)
                  / rawRows.filter(r=>r.ocpTotal!==null).length;
  const avgAbn    = abnVals.reduce((a,b)=>a+b,0) / (abnVals.length || 1);
  const totalVol  = volVals.reduce((a,b)=>a+b,0);
  const avgTmaSec = tmaVals.reduce((a,b)=>a+b,0) / (tmaVals.length || 1);
  const avgTmeSec = tmeVals.reduce((a,b)=>a+b,0) / (tmeVals.length || 1);

  /* Ocupação média por matrícula (média das médias de cada loja) */
  const ocpByStore = storesMeta.map(s => {
    const ns = rawRows.map(r=>r.values[s.id]).filter((v): v is number => v!==null);
    return ns.length ? ns.reduce((a,b)=>a+b,0)/ns.length : null;
  }).filter((v): v is number => v!==null);
  const avgOcpMatricula = ocpByStore.reduce((a,b)=>a+b,0) / (ocpByStore.length || 1);

  /* ── Detecção de separador por hora ── */
  function hourOf(interval: string) { return interval.split(":")[0]; }
  function isSeparatorBefore(i: number) {
    if (i === 0) return false;
    return hourOf(rawRows[i].interval) !== hourOf(rawRows[i-1].interval);
  }

  /* Legend scale */
  const LEGEND = [
    { color:C.limeGreen, label:"0% — Livre"     },
    { color:C.sageGreen, label:"1–40% — Baixo"  },
    { color:C.amber,     label:"41–79% — Médio" },
    { color:C.orange,    label:"80–89% — Alto"  },
    { color:C.hotPink,   label:"90–99% — Atenção"},
    { color:C.crimson,   label:"100% — Crítico" },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor:"#0D0620" }}>

      {/* ════════════════════ HEADER ESCURO ════════════════════ */}
      <div style={{
        background:`linear-gradient(135deg, ${C.eggplant} 0%, #1a0535 40%, ${C.purpleChart}55 100%)`,
        borderBottom:`1px solid rgba(182,117,203,0.2)`,
        padding:"12px 20px 16px",
      }}>
        {/* Título */}
        <div className="flex items-center gap-2 mb-3">
          <BarChart2 size={16} color={C.lavender}/>
          <span style={{ color:"#fff", fontWeight:900, fontSize:"0.95rem", letterSpacing:"0.04em" }}>
            Capacidade e Atendimento por Intervalo
          </span>
          <span style={{ marginLeft:"auto", fontSize:"0.6rem", color:`${C.lavender}90` }}>v3 · 30/01/2026</span>
        </div>

        {/* ─ BIG NUMBERS ─ */}
        <div className="flex gap-2 mb-4 flex-wrap">
          <BigKpi label="Ocp Matrícula (média)"    value={`${avgOcpMatricula.toFixed(1)}%`}  color={getOcpColor(avgOcpMatricula)} />
          <BigKpi label="% Ocp Total (geral)"      value={`${avgOcp.toFixed(1)}%`}            color={getOcpColor(avgOcp)} />
          <BigKpi label="% Abn (geral)"            value={`${avgAbn.toFixed(1)}%`}            color={avgAbn>3?C.crimson:avgAbn>1?C.amber:C.limeGreen} />
          <BigKpi label="Volume Total"             value={`${totalVol}`}                      color={C.lavender} sub="atendimentos" />
          <BigKpi label="TMA (média)"              value={secsToMMSS(avgTmaSec)}              color={C.hotPink}  sub="mm:ss" />
          <BigKpi label="TME (média)"              value={secsToMMSS(avgTmeSec)}              color={C.orange}   sub="mm:ss" />
        </div>

        {/* ─ FILTROS ─ */}
        <div className="flex items-end gap-2 flex-wrap">
          <FilterPill label="Mês / Ano"            value="2026 (ano) + jan" />
          <FilterPill label="Dia da Semana"         value="Todos" />
          <FilterPill label="Dias Comuns"           value="dia útil" />
          <FilterPill label="Dia do Mês"            value="30/01/26" />
          <FilterPill label="Entre Datas"           value="30/01/2026 – 30/01/2026" icon={<Calendar size={10}/>} />

          {/* Agregação */}
          <div className="flex flex-col gap-0.5">
            <span style={{ fontSize:"0.55rem", fontWeight:800, color:C.lavender, textTransform:"uppercase", letterSpacing:"0.08em" }}>AGREGAÇÃO</span>
            <div className="flex rounded-lg overflow-hidden" style={{ border:`1px solid ${C.lavender}40` }}>
              {(["acumulado","DU"] as const).map(v=>(
                <button key={v} onClick={()=>setActiveAgg(v)} style={{
                  padding:"4px 12px", fontSize:"0.7rem", fontWeight:700, border:"none", cursor:"pointer",
                  backgroundColor: activeAgg===v ? C.deepPurple : "transparent",
                  color: activeAgg===v ? "#fff" : `${C.lavender}cc`,
                }}>{v}</button>
              ))}
            </div>
          </div>

          {/* Visualização */}
          <div className="flex flex-col gap-0.5">
            <span style={{ fontSize:"0.55rem", fontWeight:800, color:C.lavender, textTransform:"uppercase", letterSpacing:"0.08em" }}>VISUALIZAÇÃO</span>
            <div className="flex items-center gap-1 rounded-lg border px-2 py-1" style={{ borderColor:`${C.lavender}40` }}>
              <Clock size={10} color={C.lavender}/>
              <span style={{ fontSize:"0.7rem", fontWeight:600, color:"#fff" }}>intra-hora</span>
            </div>
          </div>

          {/* Ordenar */}
          <div className="flex flex-col gap-0.5">
            <span style={{ fontSize:"0.55rem", fontWeight:800, color:C.lavender, textTransform:"uppercase", letterSpacing:"0.08em" }}>ORDEM CNs</span>
            <div className="flex rounded-lg overflow-hidden" style={{ border:`1px solid ${C.lavender}40` }}>
              {([["numeric","Numérica"],["entry","Entrada"]] as const).map(([v,l])=>(
                <button key={v} onClick={()=>setSortMode(v)} style={{
                  padding:"4px 10px", fontSize:"0.7rem", fontWeight:700, border:"none", cursor:"pointer",
                  display:"flex", alignItems:"center", gap:3,
                  backgroundColor: sortMode===v ? C.purpleChart : "transparent",
                  color: sortMode===v ? "#fff" : `${C.lavender}cc`,
                }}><ArrowUpDown size={9}/>{l}</button>
              ))}
            </div>
          </div>

          {/* Crítico */}
          <div className="flex flex-col gap-0.5 ml-auto">
            <span style={{ fontSize:"0.55rem", color:"transparent" }}>.</span>
            <button onClick={()=>setShowCrit(!showCrit)} className="flex items-center gap-2 rounded-lg border transition-all"
              style={{
                padding:"4px 12px", fontSize:"0.7rem", fontWeight:700, border:"none", cursor:"pointer",
                borderRadius:8,
                backgroundColor: showCrit ? C.crimson : "rgba(255,255,255,0.08)",
                color: showCrit ? "#fff" : `${C.lavender}cc`,
                border: `1px solid ${showCrit ? C.crimson : C.lavender+"40"}`,
              }}>
              <AlertCircle size={12}/> Destacar &gt;80%
            </button>
          </div>
        </div>
      </div>

      {/* ════════════════════ TABELA ════════════════════ */}
      <div className="flex-1 overflow-auto" style={{ padding:"0 0 20px" }}>
        <table style={{ borderCollapse:"collapse", width:"100%", tableLayout:"auto", minWidth:900 }}>

          {/* ─── THEAD ─── */}
          <thead style={{ position:"sticky", top:0, zIndex:20 }}>
            {/* Linha de cabeçalho dos grupos */}
            <tr>
              {/* Coluna Intervalo */}
              <th colSpan={1} style={{
                position:"sticky", left:0, zIndex:22,
                background:`linear-gradient(90deg, ${C.eggplant}, ${C.purpleChart})`,
                padding:"8px 14px", textAlign:"left",
                borderRight:`2px solid ${C.lavender}30`,
                minWidth:80,
              }}>
                <span style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.58rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.12em" }}>
                  INTERVALO
                </span>
              </th>

              {/* Grupo: % Ocupação por Loja */}
              <th colSpan={sortedStores.length} style={{
                background:`linear-gradient(90deg, ${C.eggplant}, ${C.deepPurple})`,
                padding:"8px 14px", textAlign:"center",
                borderRight:`2px solid ${C.lavender}25`,
              }}>
                <span style={{ color:C.lavender, fontSize:"0.6rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.1em" }}>
                  % Ocupação por Loja
                </span>
              </th>

              {/* Grupo: Total Consolidado */}
              <th colSpan={5} style={{
                background:`linear-gradient(90deg, ${C.purpleChart}, ${C.eggplant})`,
                padding:"8px 14px", textAlign:"center",
              }}>
                <span style={{ color:"#fff", fontSize:"0.6rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.1em" }}>
                  Total Consolidado
                </span>
              </th>
            </tr>

            {/* Linha dos IDs das lojas */}
            <tr style={{ backgroundColor:"#1a0535", borderBottom:`2px solid ${C.lavender}20` }}>
              <th style={{
                position:"sticky", left:0, zIndex:22,
                backgroundColor:"#1a0535",
                padding:"6px 14px", textAlign:"left",
                borderRight:`2px solid ${C.lavender}30`,
              }}>
                <span style={{ color:"rgba(255,255,255,0.3)", fontSize:"0.55rem", fontWeight:700 }}>CN</span>
              </th>
              {sortedStores.map(s=>(
                <th key={s.id} style={{ padding:"6px 6px", textAlign:"center", minWidth:90 }}>
                  <span style={{ color:C.lavender, fontSize:"0.6rem", fontWeight:700 }}>{s.id}</span>
                </th>
              ))}
              {[
                { key:"ocp",  label:"% Ocp Total"  },
                { key:"abn",  label:"% Abn"         },
                { key:"vol",  label:"Volume"         },
                { key:"tma",  label:"TMA"            },
                { key:"tme",  label:"TME"            },
              ].map(col=>(
                <th key={col.key} style={{
                  padding:"6px 10px", textAlign:"center",
                  borderLeft: col.key==="ocp" ? `2px solid ${C.lavender}25` : undefined,
                  minWidth: col.key==="ocp" ? 110 : 68,
                }}>
                  <span style={{ color:C.lavender, fontSize:"0.6rem", fontWeight:700, whiteSpace:"nowrap" }}>{col.label}</span>
                </th>
              ))}
            </tr>
          </thead>

          {/* ─── TBODY ─── */}
          <tbody>
            {rawRows.map((row, ri) => {
              const crit   = showCrit && row.ocpTotal !== null && row.ocpTotal >= 80;
              const alt    = ri % 2 !== 0;
              const isSep  = isSeparatorBefore(ri);

              const tSec   = row.tma ? parseMMSS(row.tma) : null;
              const tmeSec = row.tme ? parseMMSS(row.tme) : null;

              const tAbn = row.abn  !== null ? norm(row.abn,  abnMin, abnMax) : 0;
              const tVol = row.vol  !== null ? norm(row.vol,  volMin, volMax) : 0;
              const tTma = tSec     !== null ? norm(tSec,     tmaMin, tmaMax) : 0;
              const tTme = tmeSec   !== null ? norm(tmeSec,   tmeMin, tmeMax) : 0;

              // fundo alternado escuro
              const rowBg = crit
                ? "rgba(204,61,112,0.07)"
                : alt
                  ? "rgba(255,255,255,0.025)"
                  : "rgba(255,255,255,0.01)";

              // separador de hora: borda top cinza clara
              const sepStyle = isSep
                ? { borderTop:`2px solid rgba(209,209,209,0.18)` }
                : {};

              return (
                <tr key={row.interval} style={{
                  backgroundColor: rowBg,
                  borderLeft: crit ? `3px solid ${C.crimson}` : "3px solid transparent",
                  borderBottom:`1px solid rgba(255,255,255,0.04)`,
                  ...sepStyle,
                }}>
                  {/* ─ Intervalo ─ */}
                  <td style={{
                    position:"sticky", left:0, zIndex:5,
                    backgroundColor: crit ? "rgba(204,61,112,0.1)" : alt ? "#0f021e" : "#0D0620",
                    padding:"5px 14px",
                    borderRight:`2px solid ${C.lavender}18`,
                    whiteSpace:"nowrap",
                  }}>
                    <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                      {isSep && (
                        <span style={{ width:5, height:5, borderRadius:"50%", backgroundColor:C.lavender, opacity:0.5, flexShrink:0 }}/>
                      )}
                      <span style={{
                        fontWeight: isSep ? 900 : 700,
                        fontSize:"0.77rem",
                        fontFamily:"monospace",
                        color: isSep ? C.lavender : "rgba(255,255,255,0.75)",
                      }}>{row.interval}</span>
                    </div>
                  </td>

                  {/* ─ Células de loja ─ */}
                  {sortedStores.map(s => (
                    <OcpBarCell key={s.id} val={row.values[s.id] ?? null} />
                  ))}

                  {/* ─ % Ocp Total ─ */}
                  <td style={{ padding:"3px 10px", borderLeft:`2px solid ${C.lavender}18`, minWidth:110 }}>
                    {row.ocpTotal !== null ? (
                      <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                        <div style={{
                          flex:1, height:4, borderRadius:99,
                          backgroundColor:`${getOcpColor(row.ocpTotal)}28`, overflow:"hidden"
                        }}>
                          <div style={{
                            width:`${Math.min(row.ocpTotal,100)}%`, height:"100%",
                            backgroundColor:getOcpColor(row.ocpTotal), borderRadius:99
                          }}/>
                        </div>
                        <span style={{
                          fontSize:"0.74rem", fontWeight:900,
                          color:getOcpColor(row.ocpTotal), minWidth:38, textAlign:"right"
                        }}>
                          {row.ocpTotal.toFixed(1)}%
                        </span>
                      </div>
                    ) : <span style={{ color:"rgba(255,255,255,0.2)", fontSize:"0.65rem" }}>—</span>}
                  </td>

                  {/* ─ % Abn (mapa de calor) ─ */}
                  <td style={{ padding:"3px 6px", textAlign:"center" }}>
                    {row.abn !== null ? (
                      <span style={{
                        display:"inline-block", borderRadius:6, padding:"2px 7px",
                        backgroundColor: tAbn > 0.1 ? heatBg(tAbn) : "transparent",
                        fontSize:"0.72rem", fontWeight:700,
                        color: tAbn > 0.1 ? heatText(tAbn) : "rgba(255,255,255,0.6)",
                      }}>
                        {row.abn.toFixed(1)}%
                      </span>
                    ) : <span style={{ color:"rgba(255,255,255,0.2)", fontSize:"0.65rem" }}>—</span>}
                  </td>

                  {/* ─ Volume (mapa de calor) ─ */}
                  <td style={{ padding:"3px 6px", textAlign:"center" }}>
                    {row.vol !== null ? (
                      <span style={{
                        display:"inline-block", borderRadius:6, padding:"2px 8px",
                        backgroundColor: tVol > 0.1 ? heatBg(tVol) : "transparent",
                        fontSize:"0.74rem", fontWeight:800,
                        color: tVol > 0.1 ? heatText(tVol) : "rgba(255,255,255,0.6)",
                      }}>
                        {row.vol}
                      </span>
                    ) : <span style={{ color:"rgba(255,255,255,0.2)", fontSize:"0.65rem" }}>—</span>}
                  </td>

                  {/* ─ TMA (mapa de calor) ─ */}
                  <td style={{ padding:"3px 6px", textAlign:"center" }}>
                    {row.tma ? (
                      <span style={{
                        display:"inline-block", borderRadius:6, padding:"2px 7px",
                        backgroundColor: tTma > 0.1 ? heatBg(tTma) : "transparent",
                        fontSize:"0.71rem", fontWeight:700, fontFamily:"monospace",
                        color: tTma > 0.1 ? heatText(tTma) : "rgba(255,255,255,0.6)",
                      }}>
                        {row.tma}
                      </span>
                    ) : <span style={{ color:"rgba(255,255,255,0.2)", fontSize:"0.65rem" }}>—</span>}
                  </td>

                  {/* ─ TME (mapa de calor) ─ */}
                  <td style={{ padding:"3px 6px", textAlign:"center" }}>
                    {row.tme ? (
                      <span style={{
                        display:"inline-block", borderRadius:6, padding:"2px 7px",
                        backgroundColor: tTme > 0.1 ? heatBg(tTme) : "transparent",
                        fontSize:"0.71rem", fontWeight:700, fontFamily:"monospace",
                        color: tTme > 0.1 ? heatText(tTme) : "rgba(255,255,255,0.6)",
                      }}>
                        {row.tme}
                      </span>
                    ) : <span style={{ color:"rgba(255,255,255,0.2)", fontSize:"0.65rem" }}>—</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ════════════════════ RODAPÉ / LEGENDA ════════════════════ */}
      <div style={{
        backgroundColor:"#0D0620",
        borderTop:`1px solid ${C.lavender}15`,
        padding:"8px 20px",
        display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8,
      }}>
        {/* Escala % Ocp */}
        <div style={{ display:"flex", alignItems:"center", gap:3, flexWrap:"wrap" }}>
          <span style={{ fontSize:"0.56rem", fontWeight:800, color:`${C.lavender}80`, textTransform:"uppercase", marginRight:4 }}>% Ocp:</span>
          {LEGEND.map((l,i)=>(
            <div key={l.label} style={{ display:"flex", alignItems:"center", gap:4 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", backgroundColor:l.color }}/>
              <span style={{ fontSize:"0.57rem", fontWeight:600, color:"rgba(255,255,255,0.45)", whiteSpace:"nowrap" }}>{l.label}</span>
              {i < LEGEND.length-1 && <span style={{ color:"rgba(255,255,255,0.12)", fontSize:"0.7rem" }}>·</span>}
            </div>
          ))}
        </div>
        {/* Mapa de calor */}
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ fontSize:"0.56rem", fontWeight:800, color:`${C.lavender}80`, textTransform:"uppercase" }}>Mapa de calor (Abn/Vol/TMA/TME):</span>
          {[0,0.25,0.5,0.75,1].map(t=>(
            <div key={t} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
              <div style={{ width:18, height:10, borderRadius:3, backgroundColor:heatBg(t), border:"1px solid rgba(255,255,255,0.05)" }}/>
              <span style={{ fontSize:"0.5rem", color:"rgba(255,255,255,0.25)" }}>{Math.round(t*100)}%</span>
            </div>
          ))}
          <span style={{ fontSize:"0.56rem", color:"rgba(255,255,255,0.3)" }}>→ pior</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:4 }}>
          <span style={{ fontSize:"0.56rem", color:"rgba(255,255,255,0.3)" }}>⚠️ &gt;100% — ajuste pendente no ponto</span>
          <span style={{ color:"rgba(255,255,255,0.12)" }}>·</span>
          <span style={{ fontSize:"0.56rem", color:`${C.lavender}50` }}>{rawRows.length} intervalos · {storesMeta.length} CNs · 30/01/2026</span>
        </div>
      </div>
    </div>
  );
}
