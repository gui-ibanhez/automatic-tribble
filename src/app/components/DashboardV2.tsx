import { useState, useMemo } from "react";
import {
  ChevronDown, Calendar, Clock,
  BarChart2, Users, TrendingUp, AlertCircle, Timer,
  ArrowUpDown, AlertTriangle,
} from "lucide-react";

/* ─────────────────────────────── PALETA ─────────────────────────────── */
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

/* ─────────────────────────────── HELPERS ────────────────────────────── */
function getOcpColor(val: number | null): string {
  if (val === null) return "transparent";
  if (val === 0)   return C.limeGreen;
  if (val <= 40)   return C.sageGreen;
  if (val <= 79)   return C.amber;
  if (val <= 89)   return C.orange;
  if (val < 100)   return C.hotPink;
  return C.crimson;
}

function blendHex(c1: string, c2: string, t: number): string {
  const p = (s: string) => [
    parseInt(s.slice(1,3),16),
    parseInt(s.slice(3,5),16),
    parseInt(s.slice(5,7),16),
  ];
  const [r1,g1,b1]=p(c1), [r2,g2,b2]=p(c2);
  return `rgb(${Math.round(r1+(r2-r1)*t)},${Math.round(g1+(g2-g1)*t)},${Math.round(b1+(b2-b1)*t)})`;
}

/** Mapa de calor: branco → âmbar → framboesa */
function getHeatColor(val: number, max: number): string {
  if (!max || val === 0) return "#f5f5f5";
  const t = Math.min(val / max, 1);
  if (t < 0.5) return blendHex("#ffffff", C.amber, t * 2);
  return blendHex(C.amber, C.crimson, (t - 0.5) * 2);
}
function heatText(val: number, max: number): string {
  return (max ? val / max : 0) > 0.55 ? "#fff" : C.charcoal;
}

/** FTE: verde-suave → âmbar → framboesa */
function getFteColor(fte: number, max: number): string {
  if (!max) return "#f0f0f0";
  const t = Math.min(fte / max, 1);
  if (t < 0.4) return blendHex("#e8f5d6", C.sageGreen, t / 0.4);
  if (t < 0.7) return blendHex(C.sageGreen, C.amber, (t-0.4)/0.3);
  return blendHex(C.amber, C.crimson, (t-0.7)/0.3);
}

function parseMMSS(s: string): number {
  const [m, sec] = s.split(":").map(Number);
  return m * 60 + (sec || 0);
}
function secsToMMSS(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.round(s % 60);
  return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
}

/* ─────────────────────────────── TYPES ──────────────────────────────── */
type StoreInfo = { id: string; entryOrder: number; fte: number };
type RowV2 = {
  interval: string;
  values:   Record<string, number | null>;  // pode ultrapassar 100
  ocpTotal: number | null;
  abn:      number | null;
  vol:      number | null;
  tma:      string | null;   // MM:SS  ex: "28:30"
  tme:      string | null;   // MM:SS  ex: "05:15"
};

/* ─────────────────────────────── LOJAS ─────────────────────────────── */
const storesMeta: StoreInfo[] = [
  { id:"157634", entryOrder:3,  fte:8  },
  { id:"98499",  entryOrder:1,  fte:12 },
  { id:"92099",  entryOrder:2,  fte:10 },
  { id:"27990",  entryOrder:7,  fte:6  },
  { id:"159482", entryOrder:8,  fte:5  },
  { id:"113004", entryOrder:4,  fte:9  },
  { id:"65078",  entryOrder:5,  fte:7  },
  { id:"153546", entryOrder:6,  fte:11 },
  { id:"161427", entryOrder:9,  fte:4  },
  { id:"161859", entryOrder:10, fte:3  },
  { id:"176629", entryOrder:11, fte:6  },
  { id:"126029", entryOrder:12, fte:8  },
];

/* ────────────────────── DADOS 15-MIN (escadinha crescente) ──────────── */
const rawRows: RowV2[] = [
  // 09h — arranque
  { interval:"09:45", values:{157634:0,   98499:null, 92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:5,    abn:null, vol:null, tma:null,    tme:null    },
  // 10h — rampa suave
  { interval:"10:00", values:{157634:0,   98499:null, 92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:8,    abn:null, vol:null, tma:null,    tme:null    },
  { interval:"10:15", values:{157634:0,   98499:null, 92099:0,   27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:12,   abn:null, vol:null, tma:null,    tme:null    },
  { interval:"10:30", values:{157634:67,  98499:null, 92099:27,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:18.7, abn:0.0,  vol:2,    tma:"12:30", tme:"00:15" },
  { interval:"10:45", values:{157634:67,  98499:null, 92099:93,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:25,   abn:0.0,  vol:2,    tma:"35:20", tme:"25:10" },
  // 11h — crescendo
  { interval:"11:00", values:{157634:80,  98499:null, 92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:32,   abn:0.0,  vol:1,    tma:"28:40", tme:"03:20" },
  { interval:"11:15", values:{157634:100, 98499:null, 92099:112, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:38,   abn:null, vol:null, tma:null,    tme:null    },
  { interval:"11:30", values:{157634:13,  98499:null, 92099:108, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:45,   abn:null, vol:null, tma:null,    tme:null    },
  { interval:"11:45", values:{157634:0,   98499:null, 92099:80,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:52,   abn:null, vol:null, tma:null,    tme:null    },
  // 12h — meio-dia
  { interval:"12:00", values:{157634:0,   98499:0,    92099:13,  27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:58,   abn:0.0,  vol:1,    tma:"73:30", tme:"01:30" },
  { interval:"12:15", values:{157634:0,   98499:53,   92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:65,   abn:0.0,  vol:1,    tma:"44:20", tme:"00:45" },
  { interval:"12:30", values:{157634:0,   98499:100,  92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:72,   abn:null, vol:null, tma:null,    tme:null    },
  { interval:"12:45", values:{157634:0,   98499:100,  92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:33, 161427:null,161859:null,176629:null,126029:null}, ocpTotal:78,   abn:0.0,  vol:2,    tma:"02:10", tme:"10:20" },
  // 13h — pico crítico
  { interval:"13:00", values:{157634:0,   98499:47,   92099:100, 27990:null,159482:null,113004:0,  65078:0,  153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:82,   abn:1.2,  vol:3,    tma:"24:00", tme:"05:00" },
  { interval:"13:15", values:{157634:0,   98499:7,    92099:73,  27990:null,159482:null,113004:0,  65078:33, 153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:85,   abn:0.0,  vol:2,    tma:"08:00", tme:"00:30" },
  { interval:"13:30", values:{157634:0,   98499:93,   92099:0,   27990:null,159482:null,113004:0,  65078:87, 153546:0,  161427:null,161859:null,176629:null,126029:null}, ocpTotal:88,   abn:1.8,  vol:4,    tma:"54:00", tme:"13:40" },
  { interval:"13:45", values:{157634:100, 98499:100,  92099:100, 27990:null,159482:null,113004:80, 65078:93, 153546:87, 161427:null,161859:null,176629:null,126029:null}, ocpTotal:94.3, abn:3.5,  vol:7,    tma:"52:30", tme:"18:00" },
  // 14h — máximo
  { interval:"14:00", values:{157634:87,  98499:100,  92099:93,  27990:null,159482:null,113004:82, 65078:80, 153546:100,161427:null,161859:null,176629:null,126029:null}, ocpTotal:91.8, abn:2.0,  vol:5,    tma:"48:30", tme:"12:10" },
];

/* ─────────────────────────── AGRUPAMENTO POR HORA ───────────────────── */
function aggregateByHour(rows: RowV2[]): RowV2[] {
  const groups = new Map<string, RowV2[]>();
  rows.forEach(r => {
    const h = r.interval.split(":")[0] + "h";
    if (!groups.has(h)) groups.set(h, []);
    groups.get(h)!.push(r);
  });
  return Array.from(groups.entries()).map(([hour, grp]) => {
    const ids = Object.keys(grp[0].values);
    const values: Record<string, number | null> = {};
    ids.forEach(id => {
      const ns = grp.map(r => r.values[id]).filter((v): v is number => v !== null);
      values[id] = ns.length ? Math.max(...ns) : null;
    });
    const avg = (arr: (number|null)[]) => {
      const ns = arr.filter((v): v is number => v !== null);
      return ns.length ? ns.reduce((a,b)=>a+b,0)/ns.length : null;
    };
    const sum = (arr: (number|null)[]) => {
      const ns = arr.filter((v): v is number => v !== null);
      return ns.length ? ns.reduce((a,b)=>a+b,0) : null;
    };
    const avgT = (arr: (string|null)[]) => {
      const ns = arr.filter((v): v is string => v !== null);
      return ns.length ? secsToMMSS(ns.map(parseMMSS).reduce((a,b)=>a+b,0)/ns.length) : null;
    };
    return {
      interval: hour, values,
      ocpTotal: avg(grp.map(r=>r.ocpTotal)),
      abn:      avg(grp.map(r=>r.abn)),
      vol:      sum(grp.map(r=>r.vol)),
      tma:      avgT(grp.map(r=>r.tma)),
      tme:      avgT(grp.map(r=>r.tme)),
    };
  });
}

/* ──────────────────────── STAIRCASE CHART ───────────────────────────── */
function StaircaseChart({ data }: { data: { label: string; value: number | null }[] }) {
  const MAX_H = 72;
  return (
    <div style={{ position:"relative" }}>
      {/* Linhas de referência horizontais */}
      {[25,50,75,100].map(pct => (
        <div key={pct} style={{
          position:"absolute", left:0, right:0,
          bottom: (pct / 100) * MAX_H + 14,
          borderTop:`1px dashed ${C.deepPurple}18`,
          display:"flex", alignItems:"flex-start",
        }}>
          <span style={{ fontSize:"0.38rem", color:C.grayMid, paddingLeft:2, marginTop:-6 }}>{pct}%</span>
        </div>
      ))}

      {/* Barras */}
      <div style={{ display:"flex", alignItems:"flex-end", gap:4, height: MAX_H + 28, paddingBottom:14, position:"relative", zIndex:1 }}>
        {data.map((d, i) => {
          const pct  = d.value ?? 0;
          const color = getOcpColor(pct > 0 ? pct : null);
          const barH  = Math.max((pct / 100) * MAX_H, pct > 0 ? 4 : 0);
          const isOver = pct >= 80;

          return (
            <div key={i} title={`${d.label}: ${pct.toFixed(1)}%`}
              style={{ display:"flex", flexDirection:"column", alignItems:"center", flex:1, cursor:"default" }}>
              {/* Valor acima */}
              <span style={{ fontSize:"0.45rem", fontWeight:800, color: pct > 0 ? color : C.grayLight, marginBottom:2 }}>
                {pct > 0 ? `${pct.toFixed(0)}%` : ""}
              </span>
              {/* Barra */}
              <div style={{ width:"100%", position:"relative" }}>
                <div style={{
                  width:"100%", height:barH,
                  background: pct > 0
                    ? `linear-gradient(180deg, ${color}cc 0%, ${color} 100%)`
                    : `${C.grayLight}40`,
                  borderRadius:"4px 4px 0 0",
                  boxShadow: isOver ? `0 -2px 8px ${color}60` : "none",
                  transition:"height 0.4s ease",
                }} />
                {/* Brilho no topo da barra */}
                {pct > 0 && (
                  <div style={{
                    position:"absolute", top:0, left:0, right:0,
                    height:3, borderRadius:"4px 4px 0 0",
                    backgroundColor:"rgba(255,255,255,0.35)",
                  }} />
                )}
              </div>
              {/* Linha base */}
              <div style={{ width:"100%", height:1, backgroundColor:`${C.deepPurple}25` }} />
              {/* Label */}
              <span style={{
                fontSize:"0.42rem", color: isOver ? C.crimson : C.grayMid,
                marginTop:3, fontWeight: isOver ? 800 : 600,
                whiteSpace:"nowrap",
              }}>
                {d.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ──────────────────────── FTE PANEL ─────────────────────────────────── */
function FtePanel({ stores, maxFte }: { stores: StoreInfo[]; maxFte: number }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
      {stores.map(s => {
        const bg   = getFteColor(s.fte, maxFte);
        const t    = s.fte / maxFte;
        const txt  = t > 0.55 ? "#fff" : C.charcoal;
        return (
          <div key={s.id} style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:"0.58rem", fontWeight:700, color:C.eggplant, width:46, flexShrink:0, fontFamily:"monospace" }}>
              {s.id}
            </span>
            <div style={{ flex:1, height:18, borderRadius:6, backgroundColor:`${C.deepPurple}0A`, overflow:"hidden" }}>
              <div style={{
                width:`${(s.fte/maxFte)*100}%`, height:"100%",
                background:`linear-gradient(90deg, ${bg}99, ${bg})`,
                borderRadius:6,
                display:"flex", alignItems:"center", justifyContent:"flex-end", paddingRight:5,
                transition:"width 0.5s",
              }}>
                <span style={{ fontSize:"0.58rem", fontWeight:900, color:txt }}>{s.fte}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ──────────────────────── OCP CELL V2 ───────────────────────────────── */
function OcpCellV2({ val }: { val: number | null }) {
  if (val === null) return (
    <td style={{ padding:"5px 6px", textAlign:"center", minWidth:58 }}>
      <span style={{ color:C.grayLight, fontSize:"0.66rem" }}>—</span>
    </td>
  );
  const over = val > 100;
  const color = getOcpColor(Math.min(val, 100));
  return (
    <td style={{ padding:"3px 5px", textAlign:"center", minWidth:58 }}>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
        <div style={{ display:"flex", alignItems:"center", gap:2 }}>
          {over && (
            <span
              title="Ocupação > 100% — ajustes pendentes no ponto"
              style={{ fontSize:"0.6rem", lineHeight:1, cursor:"help" }}
            >⚠️</span>
          )}
          <span style={{ color: over ? C.orange : color, fontWeight:700, fontSize:"0.7rem" }}>{val}%</span>
        </div>
        <div style={{ width:34, height:3, borderRadius:99, backgroundColor:`${color}28`, overflow:"hidden" }}>
          <div style={{ width:`${Math.min(val,100)}%`, height:"100%", backgroundColor:color, borderRadius:99 }} />
        </div>
      </div>
    </td>
  );
}

/* ──────────────────────── FILTER PILL ───────────────────────────────── */
function FilterPill({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span style={{ fontSize:"0.57rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.08em" }}>{label}</span>
      <button className="flex items-center gap-1.5 rounded-lg border bg-white transition-colors"
        style={{ borderColor:`${C.deepPurple}25`, padding:"5px 10px", fontSize:"0.72rem", fontWeight:600, color:C.charcoal }}>
        {icon && <span style={{ color:C.deepPurple }}>{icon}</span>}
        {value}
        <ChevronDown size={11} color={C.deepPurple} />
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════ */
export function DashboardV2() {
  const [viewMode,    setViewMode]    = useState<"15min"|"hour">("15min");
  const [sortMode,    setSortMode]    = useState<"numeric"|"entry">("numeric");
  const [showCritical,setShowCritical]= useState(true);
  const [activeAgg,   setActiveAgg]   = useState<"acumulado"|"DU">("acumulado");

  const sortedStores = useMemo(() =>
    [...storesMeta].sort((a,b) =>
      sortMode === "numeric" ? a.id.localeCompare(b.id) : a.entryOrder - b.entryOrder
    ), [sortMode]);

  const displayedRows = useMemo(() =>
    viewMode === "hour" ? aggregateByHour(rawRows) : rawRows,
    [viewMode]);

  const maxVol = useMemo(() => Math.max(1, ...displayedRows.map(r => r.vol  ?? 0)), [displayedRows]);
  const maxAbn = useMemo(() => Math.max(1, ...displayedRows.map(r => r.abn  ?? 0)), [displayedRows]);
  const maxFte = Math.max(1, ...storesMeta.map(s => s.fte));

  const isCritical = (row: RowV2) => showCritical && row.ocpTotal !== null && row.ocpTotal >= 80;

  const staircaseData = displayedRows.map(r => ({ label: r.interval, value: r.ocpTotal }));

  const kpis = [
    { label:"LOJAS ATIVAS",      value:"12",    icon:<Users size={16}/>,      color:C.deepPurple,  bg:`${C.deepPurple}14` },
    { label:"OCP MÉDIA GERAL",   value:"52,4%", icon:<BarChart2 size={16}/>,  color:C.purpleChart, bg:`${C.purpleChart}14` },
    { label:"PICO DE OCUPAÇÃO",  value:"94,3%", icon:<TrendingUp size={16}/>, color:C.orange,      bg:`${C.orange}18` },
    { label:"INTERVALO CRÍTICO", value:"13:45", icon:<Timer size={16}/>,      color:C.crimson,     bg:`${C.crimson}14` },
  ];

  const LEGEND = [
    { color:C.limeGreen, label:"0% — Livre"        },
    { color:C.sageGreen, label:"1–40% — Baixo"     },
    { color:C.amber,     label:"41–79% — Médio"    },
    { color:C.orange,    label:"80–89% — Alto"      },
    { color:C.hotPink,   label:"90–99% — Atenção"  },
    { color:C.crimson,   label:"100% — Crítico"    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor:"#F8F5FC" }}>

      {/* ── FILTROS ── */}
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
              {(["acumulado","DU"] as const).map(v => (
                <button key={v} onClick={()=>setActiveAgg(v)} style={{
                  padding:"5px 14px", fontSize:"0.72rem", fontWeight:700, border:"none", cursor:"pointer", transition:"all .15s",
                  backgroundColor: activeAgg===v ? C.deepPurple : "#fff",
                  color: activeAgg===v ? "#fff" : C.charcoal,
                }}>{v}</button>
              ))}
            </div>
          </div>

          {/* Visualização: 15min | hora */}
          <div className="flex flex-col gap-0.5">
            <span style={{ fontSize:"0.57rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.08em" }}>
              VISUALIZAÇÃO
            </span>
            <div className="flex rounded-lg overflow-hidden" style={{ border:`1px solid ${C.deepPurple}25` }}>
              {([["15min","15 min"],["hour","Por hora"]] as const).map(([v,l])=>(
                <button key={v} onClick={()=>setViewMode(v)} style={{
                  padding:"5px 14px", fontSize:"0.72rem", fontWeight:700, border:"none", cursor:"pointer", transition:"all .15s",
                  display:"flex", alignItems:"center", gap:4,
                  backgroundColor: viewMode===v ? C.deepPurple : "#fff",
                  color: viewMode===v ? "#fff" : C.charcoal,
                }}><Clock size={10}/>{l}</button>
              ))}
            </div>
          </div>

          {/* Ordenar CNs */}
          <div className="flex flex-col gap-0.5">
            <span style={{ fontSize:"0.57rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.08em" }}>
              ORDEM DAS CNs
            </span>
            <div className="flex rounded-lg overflow-hidden" style={{ border:`1px solid ${C.purpleChart}40` }}>
              {([["numeric","Numérica"],["entry","Entrada"]] as const).map(([v,l])=>(
                <button key={v} onClick={()=>setSortMode(v)} style={{
                  padding:"5px 12px", fontSize:"0.72rem", fontWeight:700, border:"none", cursor:"pointer", transition:"all .15s",
                  display:"flex", alignItems:"center", gap:4,
                  backgroundColor: sortMode===v ? C.purpleChart : "#fff",
                  color: sortMode===v ? "#fff" : C.charcoal,
                }}><ArrowUpDown size={10}/>{l}</button>
              ))}
            </div>
          </div>

          {/* Crítico */}
          <div className="ml-auto flex flex-col gap-0.5">
            <span style={{ fontSize:"0.57rem", color:"transparent" }}>.</span>
            <button onClick={()=>setShowCritical(!showCritical)}
              className="flex items-center gap-2 rounded-lg border transition-all"
              style={{
                padding:"5px 14px", fontSize:"0.72rem", fontWeight:700,
                borderColor: showCritical ? C.crimson : `${C.deepPurple}25`,
                backgroundColor: showCritical ? C.crimson : "#fff",
                color: showCritical ? "#fff" : C.grayMid,
              }}>
              <AlertCircle size={13}/>Destacar críticos
            </button>
          </div>
        </div>
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-5 pt-4 pb-3">
        {kpis.map(k => (
          <div key={k.label} className="bg-white rounded-2xl flex items-center gap-3"
            style={{ padding:"14px 16px", border:`1px solid ${C.deepPurple}14`, boxShadow:`0 1px 8px ${C.deepPurple}08` }}>
            <div className="rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ width:38, height:38, backgroundColor:k.bg, color:k.color }}>{k.icon}</div>
            <div>
              <p style={{ fontSize:"0.55rem", fontWeight:800, color:C.grayMid, textTransform:"uppercase", letterSpacing:"0.08em" }}>{k.label}</p>
              <p style={{ fontSize:"1.3rem", fontWeight:900, color:k.color, lineHeight:1.1, marginTop:1 }}>{k.value}</p>
            </div>
            <div style={{ marginLeft:"auto", width:3, height:28, borderRadius:99, backgroundColor:k.color, opacity:0.35 }} />
          </div>
        ))}
      </div>

      {/* ── PAINEL: ESCADINHA + FTE ── */}
      <div className="mx-5 mb-3 grid gap-3" style={{ gridTemplateColumns:"1fr 280px" }}>

        {/* Escadinha */}
        <div className="bg-white rounded-2xl" style={{ border:`1px solid ${C.deepPurple}14`, padding:"16px 18px", boxShadow:`0 1px 8px ${C.deepPurple}06` }}>
          <div className="flex items-center gap-2 mb-3">
            <BarChart2 size={14} color={C.deepPurple}/>
            <span style={{ fontSize:"0.72rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.06em" }}>
              Escadinha de Ocupação
            </span>
            <span style={{ fontSize:"0.6rem", color:C.grayMid, marginLeft:4 }}>% Ocp Total · {viewMode==="hour" ? "agrupado por hora" : "intervalos de 15min"}</span>
          </div>
          <StaircaseChart data={staircaseData} />
        </div>

        {/* FTE por CN */}
        <div className="bg-white rounded-2xl" style={{ border:`1px solid ${C.deepPurple}14`, padding:"16px 18px", boxShadow:`0 1px 8px ${C.deepPurple}06` }}>
          <div className="flex items-center gap-2 mb-3">
            <Users size={14} color={C.deepPurple}/>
            <span style={{ fontSize:"0.72rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.06em" }}>FTE por CN</span>
          </div>
          <FtePanel stores={sortedStores} maxFte={maxFte} />
        </div>
      </div>

      {/* ── AVISO >100% ── */}
      <div className="mx-5 mb-2 flex items-center gap-2 rounded-xl"
        style={{ padding:"7px 14px", backgroundColor:`${C.amber}18`, border:`1px solid ${C.amber}50` }}>
        <AlertTriangle size={13} color={C.orange}/>
        <span style={{ fontSize:"0.67rem", color:C.charcoal }}>
          <strong style={{ color:C.orange }}>⚠️  Ocupação &gt; 100%</strong>
          {" "}— indica ajustes pendentes no ponto de venda (contingenciamento ou erro de escala)
        </span>
      </div>

      {/* ── TABELA ── */}
      <div className="mx-5 mb-5 bg-white rounded-2xl overflow-auto"
        style={{ border:`1px solid ${C.deepPurple}18`, boxShadow:`0 2px 20px ${C.deepPurple}08` }}>
        <table style={{ borderCollapse:"collapse", width:"100%", tableLayout:"auto" }}>

          {/* ── THEAD ── */}
          <thead>
            {/* Linha 1: cabeçalhos */}
            <tr style={{ background:`linear-gradient(90deg, ${C.eggplant} 0%, ${C.deepPurple} 100%)` }}>
              <th style={{
                position:"sticky", left:0, zIndex:10, background:C.eggplant,
                padding:"11px 16px", textAlign:"left",
                borderRight:`2px solid ${C.deepPurple}`, minWidth:86,
              }}>
                <span style={{ color:"#ffffff70", fontSize:"0.6rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.12em" }}>INTERVALO</span>
              </th>

              {sortedStores.map(s => (
                <th key={s.id} style={{ padding:"11px 6px", textAlign:"center", minWidth:58 }}>
                  <span style={{ color:C.lavender, fontSize:"0.6rem", fontWeight:700 }}>{s.id}</span>
                </th>
              ))}

              {[
                { key:"ocpTotal", label:"% Ocp Total", w:88 },
                { key:"abn",      label:"% Abn",        w:62 },
                { key:"vol",      label:"Vol",           w:50 },
                { key:"tma",      label:"TMA",           w:60 },
                { key:"tme",      label:"TME",           w:60 },
              ].map(col => (
                <th key={col.key} style={{
                  padding:"11px 10px", textAlign:"center", minWidth:col.w,
                  borderLeft: col.key==="ocpTotal" ? `2px solid ${C.deepPurple}` : undefined,
                }}>
                  <span style={{ color:C.lavender, fontSize:"0.6rem", fontWeight:700, whiteSpace:"nowrap" }}>{col.label}</span>
                </th>
              ))}
            </tr>

            {/* Linha 2: FTE por CN */}
            <tr style={{ backgroundColor:`${C.deepPurple}08`, borderBottom:`1px solid ${C.deepPurple}18` }}>
              <td style={{
                position:"sticky", left:0, zIndex:5,
                backgroundColor:`${C.deepPurple}08`, padding:"4px 16px",
                borderRight:`2px solid ${C.deepPurple}20`,
              }}>
                <span style={{ fontSize:"0.53rem", fontWeight:800, color:C.grayMid, textTransform:"uppercase" }}>FTE →</span>
              </td>
              {sortedStores.map(s => {
                const bg  = getFteColor(s.fte, maxFte);
                const t   = s.fte / maxFte;
                const txt = t > 0.5 ? "#fff" : C.charcoal;
                return (
                  <td key={s.id} style={{ padding:"4px 5px", textAlign:"center" }}>
                    <div style={{
                      display:"inline-flex", alignItems:"center", justifyContent:"center",
                      width:32, height:19, borderRadius:5, backgroundColor:bg,
                    }}>
                      <span style={{ fontSize:"0.6rem", fontWeight:900, color:txt }}>{s.fte}</span>
                    </div>
                  </td>
                );
              })}
              {[0,1,2,3,4].map(i => <td key={i} />)}
            </tr>
          </thead>

          {/* ── TBODY ── */}
          <tbody>
            {displayedRows.map((row, ri) => {
              const crit  = isCritical(row);
              const alt   = ri % 2 !== 0;
              const rowBg = crit ? "#FFF0F4" : alt ? "#FAFAFA" : "#ffffff";

              return (
                <tr key={row.interval} style={{
                  backgroundColor: rowBg,
                  borderLeft: crit ? `3px solid ${C.crimson}` : "3px solid transparent",
                  borderBottom:`1px solid ${C.deepPurple}10`,
                }}>
                  {/* Intervalo */}
                  <td style={{
                    position:"sticky", left:0, zIndex:5, backgroundColor:rowBg,
                    padding:"6px 16px", borderRight:`1px solid ${C.deepPurple}15`, whiteSpace:"nowrap",
                  }}>
                    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                      <span style={{
                        width:7, height:7, borderRadius:"50%", display:"inline-block", flexShrink:0,
                        backgroundColor: crit ? C.crimson : "transparent",
                      }}/>
                      <span style={{ color:C.eggplant, fontWeight:700, fontSize:"0.78rem", fontFamily:"monospace" }}>
                        {row.interval}
                      </span>
                    </div>
                  </td>

                  {/* Lojas */}
                  {sortedStores.map(s => (
                    <OcpCellV2 key={s.id} val={row.values[s.id] ?? null} />
                  ))}

                  {/* % Ocp Total */}
                  <td style={{ padding:"4px 10px", textAlign:"center", borderLeft:`2px solid ${C.deepPurple}12` }}>
                    {row.ocpTotal !== null ? (() => {
                      const col = getOcpColor(row.ocpTotal);
                      return (
                        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                          <span style={{ fontWeight:900, fontSize:"0.83rem", color:col }}>{row.ocpTotal.toFixed(1)}%</span>
                          <div style={{ width:54, height:4, borderRadius:99, backgroundColor:`${col}25`, overflow:"hidden" }}>
                            <div style={{ width:`${Math.min(row.ocpTotal,100)}%`, height:"100%", backgroundColor:col, borderRadius:99 }} />
                          </div>
                        </div>
                      );
                    })() : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* % Abn — mapa de calor */}
                  <td style={{ padding:"3px 6px", textAlign:"center" }}>
                    {row.abn !== null ? (
                      <div style={{
                        display:"inline-flex", alignItems:"center", justifyContent:"center",
                        padding:"3px 8px", borderRadius:7, minWidth:44,
                        backgroundColor: getHeatColor(row.abn, maxAbn),
                      }}>
                        <span style={{ fontSize:"0.7rem", fontWeight:700, color:heatText(row.abn,maxAbn) }}>
                          {row.abn.toFixed(1)}%
                        </span>
                      </div>
                    ) : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* Vol — mapa de calor */}
                  <td style={{ padding:"3px 6px", textAlign:"center" }}>
                    {row.vol !== null ? (
                      <div style={{
                        display:"inline-flex", alignItems:"center", justifyContent:"center",
                        width:30, height:26, borderRadius:8,
                        backgroundColor: getHeatColor(row.vol, maxVol),
                      }}>
                        <span style={{ fontSize:"0.75rem", fontWeight:900, color:heatText(row.vol,maxVol) }}>
                          {row.vol}
                        </span>
                      </div>
                    ) : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* TMA — MM:SS */}
                  <td style={{ padding:"6px 10px", textAlign:"center" }}>
                    {row.tma
                      ? <span style={{ fontSize:"0.72rem", fontWeight:700, color:C.eggplant, fontFamily:"monospace" }}>{row.tma}</span>
                      : <span style={{ color:C.grayLight, fontSize:"0.7rem" }}>—</span>}
                  </td>

                  {/* TME — MM:SS */}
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

        {/* Rodapé */}
        <div style={{
          display:"flex", alignItems:"center", justifyContent:"space-between",
          flexWrap:"wrap", gap:10, padding:"10px 20px",
          borderTop:`1px solid ${C.deepPurple}12`, backgroundColor:`${C.deepPurple}04`,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:4, flexWrap:"wrap" }}>
            {LEGEND.map((l, i) => (
              <div key={l.label} style={{ display:"flex", alignItems:"center", gap:5 }}>
                <div style={{ width:9, height:9, borderRadius:"50%", backgroundColor:l.color, flexShrink:0 }} />
                <span style={{ fontSize:"0.6rem", fontWeight:600, color:C.charcoal, whiteSpace:"nowrap" }}>{l.label}</span>
                {i < LEGEND.length-1 && <span style={{ color:`${C.deepPurple}28`, fontSize:"0.7rem" }}>·</span>}
              </div>
            ))}
            <span style={{ color:`${C.deepPurple}28`, fontSize:"0.7rem" }}>·</span>
            <span style={{ fontSize:"0.6rem", fontWeight:600, color:C.charcoal }}>⚠️ &gt;100% — ajuste pendente</span>
          </div>
          <span style={{ fontSize:"0.58rem", color:C.grayMid }}>
            {displayedRows.length} {viewMode==="hour"?"horas":"intervalos"} · {storesMeta.length} CNs · 30/01/2026
          </span>
        </div>
      </div>
    </div>
  );
}
