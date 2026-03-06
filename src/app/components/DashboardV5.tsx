import { useState, useMemo } from "react";
import {
  TrendingUp, TrendingDown, AlertTriangle, Bell, BellOff,
  BarChart2, Clock, Timer, Users, ChevronDown, X,
  Zap, MapPin, ArrowUpRight, ArrowDownRight, Minus,
} from "lucide-react";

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
  bg:          "#F5F4F8",
};

function getOcpColor(v: number): string {
  if (v === 0)   return C.limeGreen;
  if (v <= 40)   return C.sageGreen;
  if (v <= 60)   return C.amber;
  if (v <= 80)   return C.orange;
  if (v < 100)   return C.hotPink;
  return C.crimson;
}
function getOcpBg(v: number): string {
  if (v === 0)   return "#82D40018";
  if (v <= 40)   return "#B2D68218";
  if (v <= 60)   return "#FFB84C18";
  if (v <= 80)   return "#FF990018";
  if (v < 100)   return "#EB3C7D18";
  return "#CC3D7018";
}
function getOcpLabel(v: number): string {
  if (v === 0)   return "Livre";
  if (v <= 40)   return "Baixa";
  if (v <= 60)   return "Moderada";
  if (v <= 80)   return "Ideal";
  if (v < 100)   return "Atenção";
  return "Crítico";
}

function heatColor(t: number): string {
  if (t <= 0)   return "#82D400";
  if (t < 0.25) return "#B2D682";
  if (t < 0.5)  return C.amber;
  if (t < 0.75) return C.orange;
  if (t < 0.9)  return C.hotPink;
  return C.crimson;
}
function norm(v: number, min: number, max: number) {
  return max === min ? 0 : Math.max(0, Math.min(1, (v - min) / (max - min)));
}

/* ══════════════════════════════════════════════════════
   DADOS MOCK — 8 REGIONAIS / 288 LOJAS
══════════════════════════════════════════════════════ */
type Regional = {
  id: string;
  name: string;
  uf: string;
  totalLojas: number;
  ocpMedia: number;
  trend: number;           // diff vs D-1
  livres: number;          // 0%
  baixas: number;          // 1-40%
  moderadas: number;       // 41-60%
  ideais: number;          // 61-80%
  atencao: number;         // 81-99%
  criticas: number;        // ≥100%
  vol: number;
  tma: string;
  tme: string;
  abn: number;
};

const REGIONAIS: Regional[] = [
  { id:"R1", name:"SP Capital",   uf:"SP",          totalLojas:52, ocpMedia:78,  trend:+3.2,  livres:2,  baixas:4,  moderadas:8,  ideais:18, atencao:14, criticas:6,  vol:312, tma:"42:30", tme:"08:15", abn:2.1 },
  { id:"R2", name:"SP Interior",  uf:"SP",          totalLojas:38, ocpMedia:45,  trend:-1.8,  livres:5,  baixas:12, moderadas:10, ideais:7,  atencao:3,  criticas:1,  vol:178, tma:"35:10", tme:"05:40", abn:0.8 },
  { id:"R3", name:"RJ / ES",      uf:"RJ, ES",      totalLojas:41, ocpMedia:92,  trend:+8.5,  livres:0,  baixas:1,  moderadas:3,  ideais:10, atencao:12, criticas:15, vol:423, tma:"55:20", tme:"14:30", abn:5.3 },
  { id:"R4", name:"Minas Gerais", uf:"MG",          totalLojas:35, ocpMedia:62,  trend:+1.2,  livres:1,  baixas:5,  moderadas:9,  ideais:14, atencao:4,  criticas:2,  vol:215, tma:"38:45", tme:"07:20", abn:1.4 },
  { id:"R5", name:"Sul",          uf:"PR, SC, RS",  totalLojas:44, ocpMedia:34,  trend:-4.3,  livres:10, baixas:18, moderadas:8,  ideais:5,  atencao:2,  criticas:1,  vol:142, tma:"28:30", tme:"04:10", abn:0.5 },
  { id:"R6", name:"Nordeste",     uf:"BA, PE, CE",  totalLojas:42, ocpMedia:55,  trend:+0.7,  livres:2,  baixas:8,  moderadas:14, ideais:12, atencao:5,  criticas:1,  vol:198, tma:"33:20", tme:"06:50", abn:1.1 },
  { id:"R7", name:"Norte / CO",   uf:"AM, PA, DF",  totalLojas:21, ocpMedia:103, trend:+12.1, livres:0,  baixas:0,  moderadas:1,  ideais:3,  atencao:8,  criticas:9,  vol:287, tma:"62:10", tme:"18:40", abn:7.8 },
  { id:"R8", name:"ABC / Santos", uf:"SP",          totalLojas:15, ocpMedia:83,  trend:+5.8,  livres:0,  baixas:1,  moderadas:2,  ideais:2,  atencao:6,  criticas:4,  vol:134, tma:"48:20", tme:"11:30", abn:4.2 },
];

type AlertStore = {
  cn: string; regional: string; regId: string;
  ocp: number; abn: number; vol: number; tma: string;
};
const ALERT_STORES: AlertStore[] = [
  { cn:"161859", regional:"Norte/CO",    regId:"R7", ocp:142, abn:8.2, vol:18, tma:"72:30" },
  { cn:"92099",  regional:"RJ/ES",       regId:"R3", ocp:128, abn:6.5, vol:15, tma:"65:10" },
  { cn:"98499",  regional:"SP Capital",  regId:"R1", ocp:115, abn:5.1, vol:22, tma:"58:40" },
  { cn:"176629", regional:"Norte/CO",    regId:"R7", ocp:112, abn:7.8, vol:12, tma:"70:20" },
  { cn:"157634", regional:"RJ/ES",       regId:"R3", ocp:108, abn:4.9, vol:19, tma:"52:30" },
  { cn:"113004", regional:"ABC/Santos",  regId:"R8", ocp:100, abn:5.5, vol:9,  tma:"48:10" },
  { cn:"153546", regional:"SP Capital",  regId:"R1", ocp:97,  abn:3.2, vol:14, tma:"44:50" },
  { cn:"65078",  regional:"RJ/ES",       regId:"R3", ocp:95,  abn:4.1, vol:11, tma:"50:20" },
  { cn:"27990",  regional:"MG",          regId:"R4", ocp:93,  abn:2.8, vol:8,  tma:"38:30" },
  { cn:"159482", regional:"SP Interior", regId:"R2", ocp:89,  abn:1.9, vol:6,  tma:"32:10" },
];

/* ── Mapa térmico Regional × Intervalo ── */
const INTERVALS = ["09:45","10:00","10:15","10:30","10:45","11:00","11:15","11:30","11:45","12:00","12:15","12:30","12:45","13:00","13:15","13:30","13:45","14:00"];
// ocp por regional por intervalo (simplificado — curva de demanda por regional)
function mockOcp(baseOcp: number, idx: number, total: number): number {
  const t = idx / (total - 1); // 0..1
  const curve = Math.sin(t * Math.PI * 0.9 + 0.1); // bell curve-ish
  const v = baseOcp * (0.3 + 0.85 * curve);
  return Math.min(150, Math.max(0, Math.round(v)));
}
const HEATMAP: Record<string, number[]> = Object.fromEntries(
  REGIONAIS.map(r => [r.id, INTERVALS.map((_, i) => mockOcp(r.ocpMedia, i, INTERVALS.length))])
);

/* ══════════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════════ */
function TrendBadge({ v }: { v: number }) {
  const abs = Math.abs(v).toFixed(1);
  if (Math.abs(v) < 0.5)
    return <span style={{ display:"flex", alignItems:"center", gap:2, color:C.grayMid, fontSize:"0.65rem", fontWeight:700 }}><Minus size={10}/>{abs}pp</span>;
  if (v > 0)
    return <span style={{ display:"flex", alignItems:"center", gap:2, color:C.hotPink, fontSize:"0.65rem", fontWeight:700 }}><ArrowUpRight size={10}/>{abs}pp</span>;
  return <span style={{ display:"flex", alignItems:"center", gap:2, color:C.limeGreen, fontSize:"0.65rem", fontWeight:700 }}><ArrowDownRight size={10}/>{abs}pp</span>;
}

function StatusBadge({ ocp }: { ocp: number }) {
  const label = getOcpLabel(ocp);
  const color = getOcpColor(ocp);
  const isCrit = ocp >= 100;
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:3,
      padding:"2px 8px", borderRadius:99,
      background: isCrit ? color : `${color}20`,
      color: isCrit ? "#fff" : color,
      fontSize:"0.58rem", fontWeight:900,
      textTransform:"uppercase", letterSpacing:"0.08em",
    }}>
      {isCrit && "⚠ "}{label}
    </span>
  );
}

function FilterPill({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
      <span style={{ fontSize:"0.47rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.09em" }}>{label}</span>
      <button style={{
        display:"flex", alignItems:"center", gap:4,
        borderRadius:7, border:`1px solid ${C.deepPurple}18`,
        padding:"3px 8px", fontSize:"0.65rem", fontWeight:600,
        color:C.charcoal, backgroundColor:"#fff", cursor:"pointer",
      }}>
        {value}<ChevronDown size={9} color={C.deepPurple}/>
      </button>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   COMPONENTE PRINCIPAL
══════════════════════════════════════════════════════ */
export function DashboardV5() {
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [sortBy, setSortBy] = useState<"ocp"|"name"|"criticas">("ocp");
  const [alertFilter, setAlertFilter] = useState<"all"|"critico"|"atencao">("all");
  const [hoveredCell, setHoveredCell] = useState<{regId:string;ivIdx:number}|null>(null);

  /* ── Globais ── */
  const totalLojas    = REGIONAIS.reduce((s,r)=>s+r.totalLojas,0);
  const totalCriticas = REGIONAIS.reduce((s,r)=>s+r.criticas,0);
  const totalAtencao  = REGIONAIS.reduce((s,r)=>s+r.atencao,0);
  const totalVol      = REGIONAIS.reduce((s,r)=>s+r.vol,0);
  const avgOcp        = Math.round(REGIONAIS.reduce((s,r)=>s+r.ocpMedia*r.totalLojas,0)/totalLojas);
  const avgAbn        = +(REGIONAIS.reduce((s,r)=>s+r.abn,0)/REGIONAIS.length).toFixed(1);
  const regCriticas   = REGIONAIS.filter(r=>r.ocpMedia>=100).length;
  const regAtencao    = REGIONAIS.filter(r=>r.ocpMedia>=80&&r.ocpMedia<100).length;

  const sortedRegionais = useMemo(() => {
    return [...REGIONAIS].sort((a,b) =>
      sortBy==="ocp"     ? b.ocpMedia - a.ocpMedia
      : sortBy==="criticas" ? b.criticas - a.criticas
      : a.name.localeCompare(b.name)
    );
  }, [sortBy]);

  const filteredAlerts = ALERT_STORES.filter(s =>
    alertFilter==="all"     ? true :
    alertFilter==="critico" ? s.ocp >= 100 :
    s.ocp >= 80 && s.ocp < 100
  );

  const tmaVals = ALERT_STORES.map(s=>parseInt(s.tma));
  const tmaMin=Math.min(...tmaVals), tmaMax=Math.max(...tmaVals);
  const abnVals_ = ALERT_STORES.map(s=>s.abn);
  const abnMin=Math.min(...abnVals_), abnMax=Math.max(...abnVals_);

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", backgroundColor:C.bg, fontFamily:"Segoe UI, Arial, sans-serif" }}>

      {/* ══════ HEADER ══════ */}
      <div style={{
        backgroundColor:"#fff",
        borderBottom:`1px solid ${C.deepPurple}12`,
        padding:"10px 18px 12px",
        boxShadow:`0 1px 10px ${C.deepPurple}07`,
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
          <div style={{ width:4, height:18, borderRadius:99, backgroundColor:C.deepPurple, flexShrink:0 }}/>
          <span style={{ fontWeight:900, fontSize:"0.9rem", color:C.eggplant }}>
            Visão Executiva — Ocupação e Atendimento
          </span>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6 }}>
            {(regCriticas > 0) && (
              <span style={{
                display:"inline-flex", alignItems:"center", gap:4,
                backgroundColor:C.crimson, color:"#fff",
                fontSize:"0.58rem", fontWeight:900,
                padding:"2px 9px", borderRadius:99, letterSpacing:"0.06em",
              }}>
                <AlertTriangle size={10}/> {regCriticas} REGIONAL{regCriticas>1?"IS":""} CRÍTICA{regCriticas>1?"S":""}
              </span>
            )}
            <span style={{
              display:"inline-flex", alignItems:"center", gap:4,
              backgroundColor:C.purpleChart, color:"#fff",
              fontSize:"0.58rem", fontWeight:800,
              padding:"2px 9px", borderRadius:99, letterSpacing:"0.07em", textTransform:"uppercase",
            }}>v5 executiva</span>
            <span style={{ fontSize:"0.57rem", color:C.grayMid }}>30/01/2026 · 13:45</span>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"flex-end", gap:8, flexWrap:"wrap" }}>
          <FilterPill label="Mês / Ano"  value="jan/2026"/>
          <FilterPill label="Dia Semana" value="Todos"/>
          <FilterPill label="Tipo Dia"   value="dia útil"/>
          <FilterPill label="Data"       value="30/01/26"/>
          <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
            <span style={{ fontSize:"0.47rem", fontWeight:800, color:C.deepPurple, textTransform:"uppercase", letterSpacing:"0.09em" }}>Ordenar regionais</span>
            <div style={{ display:"flex", borderRadius:7, overflow:"hidden", border:`1px solid ${C.deepPurple}18` }}>
              {([["ocp","% Ocp"],["criticas","Críticas"],["name","Nome"]] as [typeof sortBy, string][]).map(([v,l])=>(
                <button key={v} onClick={()=>setSortBy(v)} style={{
                  padding:"3px 10px", fontSize:"0.65rem", fontWeight:700,
                  border:"none", cursor:"pointer",
                  backgroundColor: sortBy===v ? C.deepPurple : "#fff",
                  color: sortBy===v ? "#fff" : C.charcoal,
                }}>{l}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══════ ALERT BANNER ══════ */}
      {!alertDismissed && (regCriticas > 0 || totalCriticas > 0) && (
        <div style={{
          background:`linear-gradient(135deg, ${C.crimson}F0, ${C.hotPink}E0)`,
          padding:"8px 18px",
          display:"flex", alignItems:"center", gap:10,
          borderBottom:`2px solid ${C.crimson}`,
        }}>
          <Zap size={14} color="#fff" style={{ flexShrink:0 }}/>
          <div style={{ flex:1, display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
            <span style={{ color:"#fff", fontSize:"0.72rem", fontWeight:900 }}>
              ⚠ ALERTA EXECUTIVO
            </span>
            <span style={{ color:"rgba(255,255,255,.9)", fontSize:"0.67rem", fontWeight:600 }}>
              {regCriticas} regional{regCriticas>1?"is":""} acima de 100% de capacidade
            </span>
            <span style={{ color:"rgba(255,255,255,.7)", fontSize:"0.62rem" }}>·</span>
            <span style={{ color:"rgba(255,255,255,.9)", fontSize:"0.67rem", fontWeight:600 }}>
              {totalCriticas} lojas em nível crítico
            </span>
            <span style={{ color:"rgba(255,255,255,.7)", fontSize:"0.62rem" }}>·</span>
            <span style={{ color:"rgba(255,255,255,.9)", fontSize:"0.67rem", fontWeight:600 }}>
              {totalAtencao} lojas em atenção
            </span>
            <span style={{ color:"rgba(255,255,255,.7)", fontSize:"0.62rem" }}>·</span>
            <span style={{ color:"rgba(255,255,255,.85)", fontSize:"0.67rem" }}>
              Pico identificado: Norte/CO +12pp vs ontem
            </span>
          </div>
          <button onClick={()=>setAlertDismissed(true)} style={{
            background:"rgba(255,255,255,.15)", border:"none", cursor:"pointer",
            borderRadius:6, padding:"3px 6px", color:"#fff",
            display:"flex", alignItems:"center",
          }}>
            <X size={13}/>
          </button>
        </div>
      )}

      <div style={{ flex:1, overflow:"auto", padding:"12px 16px 24px", display:"flex", flexDirection:"column", gap:12 }}>

        {/* ══════ KPI GLOBAIS ══════ */}
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {[
            { label:"% Ocp Geral",    value:`${avgOcp}%`,          sub:`${totalLojas} lojas`,       color:getOcpColor(avgOcp), icon:<TrendingUp size={13}/> },
            { label:"Regionais Crít.", value:`${regCriticas}`,     sub:`de 8 regionais`,            color:C.crimson, icon:<AlertTriangle size={13}/> },
            { label:"Lojas Críticas",  value:`${totalCriticas}`,   sub:`≥100% capacidade`,          color:C.crimson, icon:<AlertTriangle size={13}/> },
            { label:"Lojas Atenção",   value:`${totalAtencao}`,    sub:`81–99% capacidade`,         color:C.hotPink, icon:<Bell size={13}/> },
            { label:"Volume Total",    value:`${totalVol.toLocaleString("pt-BR")}`, sub:`atendimentos hoje`, color:C.purpleChart, icon:<BarChart2 size={13}/> },
            { label:"% Abn Geral",     value:`${avgAbn}%`,         sub:`abandono médio`,            color:heatColor(norm(avgAbn,0,10)), icon:<Users size={13}/> },
          ].map(k=>(
            <div key={k.label} style={{
              flex:"1 1 140px", padding:"10px 14px", borderRadius:12,
              backgroundColor:"#fff",
              border:`1px solid ${k.color}20`,
              boxShadow:`0 1px 8px ${k.color}10`,
              position:"relative", overflow:"hidden",
            }}>
              <div style={{
                position:"absolute", top:0, left:0, width:3, height:"100%",
                backgroundColor:k.color, borderRadius:"2px 0 0 2px",
              }}/>
              <div style={{ paddingLeft:4 }}>
                <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:4 }}>
                  <span style={{ color:k.color }}>{k.icon}</span>
                  <span style={{ fontSize:"0.48rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.09em", color:C.grayMid }}>{k.label}</span>
                </div>
                <div style={{ fontSize:"1.8rem", fontWeight:900, color:k.color, lineHeight:1 }}>{k.value}</div>
                <div style={{ fontSize:"0.58rem", color:C.grayMid, marginTop:2 }}>{k.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ══════ CARDS REGIONAIS ══════ */}
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:8 }}>
            <MapPin size={12} color={C.purpleChart}/>
            <span style={{ fontSize:"0.62rem", fontWeight:800, color:C.eggplant, textTransform:"uppercase", letterSpacing:"0.08em" }}>
              Painel Regional — {REGIONAIS.length} Regionais · {totalLojas} Lojas
            </span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px,1fr))", gap:10 }}>
            {sortedRegionais.map(r => {
              const isCrit = r.ocpMedia >= 100;
              const isAtt  = r.ocpMedia >= 80 && r.ocpMedia < 100;
              const color  = getOcpColor(r.ocpMedia);
              const pct = (n: number) => ((n / r.totalLojas) * 100).toFixed(0);
              return (
                <div key={r.id} style={{
                  backgroundColor:"#fff",
                  borderRadius:14,
                  border:`1px solid ${color}25`,
                  boxShadow: isCrit
                    ? `0 2px 16px ${C.crimson}25, 0 0 0 1.5px ${C.crimson}40`
                    : isAtt
                    ? `0 2px 12px ${C.hotPink}15`
                    : `0 1px 8px ${C.deepPurple}06`,
                  overflow:"hidden",
                  position:"relative",
                }}>
                  {/* Faixa lateral colorida */}
                  <div style={{ position:"absolute", top:0, left:0, width:4, height:"100%", backgroundColor:color }}/>

                  <div style={{ padding:"12px 14px 12px 18px" }}>
                    {/* Header */}
                    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:10 }}>
                      <div>
                        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                          <span style={{ fontSize:"0.82rem", fontWeight:900, color:C.eggplant }}>{r.name}</span>
                          {isCrit && (
                            <span style={{ fontSize:"0.6rem", animation:"pulse 1s infinite" }}>⚠️</span>
                          )}
                        </div>
                        <span style={{
                          display:"inline-block", fontSize:"0.55rem", fontWeight:700,
                          color:C.purpleChart, backgroundColor:`${C.purpleChart}10`,
                          padding:"1px 6px", borderRadius:99, marginTop:2,
                        }}>{r.uf} · {r.totalLojas} lojas</span>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontSize:"1.9rem", fontWeight:900, color, lineHeight:1 }}>
                          {r.ocpMedia}%
                        </div>
                        <TrendBadge v={r.trend}/>
                      </div>
                    </div>

                    {/* Status + dist bar */}
                    <div style={{ marginBottom:8 }}>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:4 }}>
                        <StatusBadge ocp={r.ocpMedia}/>
                        <span style={{ fontSize:"0.55rem", color:C.grayMid }}>vs D-1</span>
                      </div>
                      {/* Stacked distribution bar */}
                      <div style={{ height:8, borderRadius:99, overflow:"hidden", display:"flex", gap:1 }} title="Distribuição das lojas por nível de ocupação">
                        {[
                          { n:r.criticas,  c:C.crimson   },
                          { n:r.atencao,   c:C.hotPink   },
                          { n:r.ideais,    c:C.orange     },
                          { n:r.moderadas, c:C.amber      },
                          { n:r.baixas,    c:C.sageGreen  },
                          { n:r.livres,    c:C.limeGreen  },
                        ].filter(s=>s.n>0).map((s,i)=>(
                          <div key={i} style={{
                            flex:s.n, backgroundColor:s.c, minWidth:2,
                          }}/>
                        ))}
                      </div>
                      {/* Labels */}
                      <div style={{ display:"flex", gap:6, marginTop:5, flexWrap:"wrap" }}>
                        {[
                          { n:r.criticas,  c:C.crimson,   l:"Crít." },
                          { n:r.atencao,   c:C.hotPink,   l:"Aten." },
                          { n:r.ideais,    c:C.orange,     l:"Ideal" },
                          { n:r.moderadas, c:C.amber,      l:"Mod."  },
                          { n:r.baixas,    c:C.sageGreen,  l:"Baixa" },
                          { n:r.livres,    c:C.limeGreen,  l:"Livre" },
                        ].filter(s=>s.n>0).map((s,i)=>(
                          <span key={i} style={{ display:"flex", alignItems:"center", gap:2, fontSize:"0.52rem", color:C.charcoal }}>
                            <span style={{ width:6, height:6, borderRadius:2, backgroundColor:s.c, flexShrink:0 }}/>
                            {s.n} {s.l}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Métricas */}
                    <div style={{
                      display:"flex", gap:0,
                      borderTop:`1px solid ${C.deepPurple}08`,
                      paddingTop:8, marginTop:2,
                    }}>
                      {[
                        { icon:<BarChart2 size={10}/>, label:"Vol", value:`${r.vol}` },
                        { icon:<Timer size={10}/>,     label:"TMA", value:r.tma },
                        { icon:<Clock size={10}/>,     label:"TME", value:r.tme },
                        { icon:<BellOff size={10}/>,   label:"Abn", value:`${r.abn}%` },
                      ].map((m,i)=>(
                        <div key={m.label} style={{
                          flex:1, textAlign:"center",
                          borderLeft: i>0 ? `1px solid ${C.deepPurple}08` : "none",
                          padding:"0 4px",
                        }}>
                          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:2, color:C.grayMid, marginBottom:1 }}>
                            {m.icon}
                            <span style={{ fontSize:"0.47rem", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.07em" }}>{m.label}</span>
                          </div>
                          <div style={{ fontSize:"0.7rem", fontWeight:800, color:C.charcoal }}>{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ══════ BOTTOM: Alertas + Mapa Térmico ══════ */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>

          {/* ── Tabela de Alertas ── */}
          <div style={{ backgroundColor:"#fff", borderRadius:14, border:`1px solid ${C.deepPurple}10`, overflow:"hidden", boxShadow:`0 2px 12px ${C.deepPurple}06` }}>
            <div style={{
              padding:"10px 14px 8px",
              borderBottom:`1px solid ${C.deepPurple}08`,
              display:"flex", alignItems:"center", justifyContent:"space-between",
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                <AlertTriangle size={13} color={C.crimson}/>
                <span style={{ fontSize:"0.7rem", fontWeight:900, color:C.eggplant }}>Top Alertas — Lojas</span>
              </div>
              <div style={{ display:"flex", gap:4 }}>
                {([["all","Todos"],["critico","≥100%"],["atencao","81–99%"]] as [typeof alertFilter, string][]).map(([v,l])=>(
                  <button key={v} onClick={()=>setAlertFilter(v)} style={{
                    padding:"2px 8px", borderRadius:6, border:"none", cursor:"pointer",
                    fontSize:"0.6rem", fontWeight:700,
                    backgroundColor: alertFilter===v ? C.deepPurple : `${C.deepPurple}10`,
                    color: alertFilter===v ? "#fff" : C.charcoal,
                  }}>{l}</button>
                ))}
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"0.65rem" }}>
                <thead>
                  <tr style={{ backgroundColor:`${C.deepPurple}06` }}>
                    {["CN","Regional","% Ocp","% Abn","Vol","TMA"].map(h=>(
                      <th key={h} style={{ padding:"6px 10px", textAlign:"left", fontSize:"0.55rem", fontWeight:800, textTransform:"uppercase", letterSpacing:"0.07em", color:C.grayMid, whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredAlerts.map((s,i)=>{
                    const color = getOcpColor(s.ocp);
                    const isCrit = s.ocp >= 100;
                    const tNorm  = norm(parseInt(s.tma),tmaMin,tmaMax);
                    const aNorm  = norm(s.abn,abnMin,abnMax);
                    return (
                      <tr key={s.cn} style={{
                        backgroundColor: isCrit ? `${C.crimson}07` : i%2===0 ? "#fff" : "#fafafa",
                        borderLeft: isCrit ? `3px solid ${C.crimson}` : "3px solid transparent",
                        borderBottom:`1px solid ${C.deepPurple}06`,
                      }}>
                        <td style={{ padding:"6px 10px", fontWeight:800, color:C.eggplant, fontFamily:"monospace" }}>{s.cn}</td>
                        <td style={{ padding:"6px 10px", color:C.charcoal }}>{s.regional}</td>
                        <td style={{ padding:"6px 10px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                            <div style={{ width:28, height:4, borderRadius:99, backgroundColor:`${color}25`, overflow:"hidden" }}>
                              <div style={{ width:`${Math.min(s.ocp,100)}%`, height:"100%", backgroundColor:color }}/>
                            </div>
                            <span style={{ color, fontWeight:900 }}>{s.ocp}%</span>
                          </div>
                        </td>
                        <td style={{ padding:"6px 10px", fontWeight:700, color:heatColor(aNorm) }}>{s.abn}%</td>
                        <td style={{ padding:"6px 10px", fontWeight:700, color:C.purpleChart }}>{s.vol}</td>
                        <td style={{ padding:"6px 10px", fontFamily:"monospace", fontWeight:700, color:heatColor(tNorm) }}>{s.tma}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Mapa Térmico Regional × Intervalo ── */}
          <div style={{ backgroundColor:"#fff", borderRadius:14, border:`1px solid ${C.deepPurple}10`, overflow:"hidden", boxShadow:`0 2px 12px ${C.deepPurple}06` }}>
            <div style={{ padding:"10px 14px 8px", borderBottom:`1px solid ${C.deepPurple}08`, display:"flex", alignItems:"center", gap:6 }}>
              <BarChart2 size={13} color={C.purpleChart}/>
              <span style={{ fontSize:"0.7rem", fontWeight:900, color:C.eggplant }}>Mapa Térmico — Regional × Intervalo</span>
              <span style={{ fontSize:"0.58rem", color:C.grayMid, marginLeft:4 }}>% ocupação média por regional ao longo do dia</span>
            </div>
            <div style={{ overflowX:"auto", padding:"10px 14px" }}>
              <table style={{ borderCollapse:"separate", borderSpacing:2, fontSize:"0.58rem" }}>
                <thead>
                  <tr>
                    <th style={{ padding:"2px 6px", textAlign:"left", fontSize:"0.52rem", fontWeight:800, color:C.grayMid, whiteSpace:"nowrap" }}>Regional</th>
                    {INTERVALS.map((iv,i)=>(
                      <th key={iv} style={{
                        padding:"2px 3px", textAlign:"center",
                        fontSize:"0.48rem", fontWeight:700, color: i%4===0 ? C.purpleChart : C.grayMid,
                        whiteSpace:"nowrap", transform:"rotate(-45deg)", transformOrigin:"bottom center",
                        height:32, verticalAlign:"bottom",
                      }}>{iv}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REGIONAIS.map(r=>(
                    <tr key={r.id}>
                      <td style={{ padding:"2px 6px", whiteSpace:"nowrap", fontWeight:700, color:C.eggplant, fontSize:"0.6rem" }}>
                        {r.name}
                      </td>
                      {HEATMAP[r.id].map((ocp,i)=>{
                        const bg   = getOcpColor(ocp);
                        const isHov = hoveredCell?.regId===r.id && hoveredCell?.ivIdx===i;
                        return (
                          <td key={i}
                            onMouseEnter={()=>setHoveredCell({regId:r.id,ivIdx:i})}
                            onMouseLeave={()=>setHoveredCell(null)}
                            title={`${r.name} · ${INTERVALS[i]} · ${ocp}%`}
                            style={{
                              width:32, height:22,
                              backgroundColor: ocp===0 ? `${C.limeGreen}30` : bg,
                              opacity: ocp===0 ? 0.5 : 1,
                              borderRadius:4, cursor:"default",
                              textAlign:"center", verticalAlign:"middle",
                              fontWeight:800, fontSize:"0.5rem",
                              color: ocp >= 60 ? "#fff" : C.charcoal,
                              outline: isHov ? `2px solid ${C.eggplant}` : "none",
                              transition:"outline .1s",
                            }}>
                            {ocp > 0 ? ocp : ""}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Legenda */}
              <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:8, flexWrap:"wrap" }}>
                {[
                  { c:C.limeGreen, l:"0% livre"        },
                  { c:C.sageGreen, l:"1–40% baixa"     },
                  { c:C.amber,     l:"41–60% moderada"  },
                  { c:C.orange,    l:"61–80% ideal"     },
                  { c:C.hotPink,   l:"81–99% atenção"   },
                  { c:C.crimson,   l:"≥100% crítico"    },
                ].map(({c,l})=>(
                  <div key={l} style={{ display:"flex", alignItems:"center", gap:3 }}>
                    <span style={{ width:10, height:10, borderRadius:2, backgroundColor:c, flexShrink:0, display:"inline-block" }}/>
                    <span style={{ fontSize:"0.52rem", color:C.charcoal }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ══════ LINHA DO TEMPO DE PICO (mini insight) ══════ */}
        <div style={{
          backgroundColor:"#fff", borderRadius:14,
          border:`1px solid ${C.deepPurple}10`,
          padding:"12px 16px",
          boxShadow:`0 1px 8px ${C.deepPurple}06`,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10 }}>
            <TrendingUp size={12} color={C.purpleChart}/>
            <span style={{ fontSize:"0.62rem", fontWeight:900, color:C.eggplant, textTransform:"uppercase", letterSpacing:"0.07em" }}>
              Evolução da Ocupação Consolidada ao Longo do Dia
            </span>
          </div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:3, height:60 }}>
            {INTERVALS.map((iv,i)=>{
              const avg = Math.round(REGIONAIS.reduce((s,r)=>s+HEATMAP[r.id][i],0)/REGIONAIS.length);
              const color = getOcpColor(avg);
              const h = Math.max(4, (avg/120)*60);
              const isSep = iv.endsWith(":00") && i>0;
              return (
                <div key={iv} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2, flex:1, position:"relative" }}>
                  {isSep && (
                    <div style={{ position:"absolute", left:0, top:0, bottom:0, width:1, backgroundColor:C.grayLight }}/>
                  )}
                  <div style={{ fontSize:"0.48rem", fontWeight:700, color, marginBottom:1 }}>{avg}%</div>
                  <div style={{
                    width:"100%", height:h,
                    backgroundColor:color, borderRadius:"3px 3px 0 0",
                    minHeight:4,
                    opacity: 0.85,
                  }}/>
                  {(iv.endsWith(":00") || iv === "09:45") && (
                    <span style={{ fontSize:"0.45rem", color:C.grayMid, whiteSpace:"nowrap", marginTop:2 }}>{iv}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
