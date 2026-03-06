import { useState } from "react";
import {
  ComposedChart, Bar, Line, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, ReferenceArea,
  Cell, Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Minus, Users, Clock, Activity, BarChart2, Target, Zap, CheckSquare, Square } from "lucide-react";
import { SharedKpiCard } from "./shared/SharedKpiCard";
import { ChartInfo } from "./shared/ChartInfo";
import { DashNavBar } from "./shared/DashNavBar";

/* ═══════════════════════════════════════════════════════
   PALETA VIVO — idêntica à V4 & V6
═══════════════════════════════════════════════════════ */
const C = {
  purple:   "#660099",
  purpleDk: "#380054",
  purpleMd: "#78009F",
  lavender: "#B675CB",
  hotPink:  "#EB3C7D",
  crimson:  "#CC3D70",
  amber:    "#FFB84C",
  orange:   "#FF9900",
  sage:     "#B2D682",
  lime:     "#82D400",
  charcoal: "#595959",
  gray:     "#A6A6A6",
  bg:       "#F5F4F8",
  card:     "#FFFFFF",
  border:   "#EBE6F4",
  text:     "#1A0033",
  muted:    "#7A6B8A",
};

/* ═══════════════════════════════════════════════════════
   DADOS MOCK — 12 meses realizados + 2 forecast
═══════════════════════════════════════════════════════ */
interface MonthRow {
  m: string; senhasRet: number; senhasAte: number; volAbn: number;
  pctAbn: number; pctOver: number; pctInc: number;
  sla5: number; sla10: number; sla15: number;
  tme: number; tma: number;
  fteMin: number; fteMed: number; fteMax: number;
  taxaOcp: number; aderencia: number; fc: boolean;
}

const DATA: MonthRow[] = [
  { m:"Mar/25", senhasRet:5820, senhasAte:4952, volAbn:868,  pctAbn:14.9, pctOver:15.2, pctInc:8.1, sla5:46, sla10:70, sla15:86, tme:7.1, tma:15.8, fteMin:16, fteMed:21.4, fteMax:27, taxaOcp:76, aderencia:82, fc:false },
  { m:"Abr/25", senhasRet:6240, senhasAte:5410, volAbn:830,  pctAbn:13.3, pctOver:14.1, pctInc:7.5, sla5:48, sla10:72, sla15:87, tme:6.8, tma:15.2, fteMin:17, fteMed:21.8, fteMax:28, taxaOcp:78, aderencia:84, fc:false },
  { m:"Mai/25", senhasRet:6580, senhasAte:5579, volAbn:1001, pctAbn:15.2, pctOver:15.8, pctInc:8.4, sla5:44, sla10:68, sla15:85, tme:7.4, tma:16.1, fteMin:17, fteMed:22.1, fteMax:29, taxaOcp:81, aderencia:80, fc:false },
  { m:"Jun/25", senhasRet:6320, senhasAte:5429, volAbn:891,  pctAbn:14.1, pctOver:14.8, pctInc:7.8, sla5:47, sla10:71, sla15:87, tme:7.0, tma:15.5, fteMin:16, fteMed:21.5, fteMax:27, taxaOcp:79, aderencia:83, fc:false },
  { m:"Jul/25", senhasRet:6890, senhasAte:5773, volAbn:1117, pctAbn:16.2, pctOver:16.5, pctInc:9.0, sla5:42, sla10:66, sla15:83, tme:7.8, tma:16.8, fteMin:18, fteMed:22.8, fteMax:30, taxaOcp:85, aderencia:78, fc:false },
  { m:"Ago/25", senhasRet:7120, senhasAte:5903, volAbn:1217, pctAbn:17.1, pctOver:17.2, pctInc:9.3, sla5:40, sla10:63, sla15:81, tme:8.2, tma:17.3, fteMin:18, fteMed:23.2, fteMax:31, taxaOcp:87, aderencia:77, fc:false },
  { m:"Set/25", senhasRet:6840, senhasAte:5759, volAbn:1081, pctAbn:15.8, pctOver:16.0, pctInc:8.8, sla5:44, sla10:67, sla15:84, tme:7.6, tma:16.4, fteMin:17, fteMed:22.4, fteMax:29, taxaOcp:83, aderencia:79, fc:false },
  { m:"Out/25", senhasRet:6560, senhasAte:5615, volAbn:945,  pctAbn:14.4, pctOver:14.9, pctInc:7.9, sla5:46, sla10:70, sla15:86, tme:7.2, tma:15.9, fteMin:17, fteMed:22.0, fteMax:28, taxaOcp:80, aderencia:81, fc:false },
  { m:"Nov/25", senhasRet:7340, senhasAte:6107, volAbn:1233, pctAbn:16.8, pctOver:17.0, pctInc:9.1, sla5:41, sla10:65, sla15:82, tme:7.9, tma:17.1, fteMin:18, fteMed:23.5, fteMax:31, taxaOcp:86, aderencia:76, fc:false },
  { m:"Dez/25", senhasRet:6980, senhasAte:5898, volAbn:1082, pctAbn:15.5, pctOver:15.6, pctInc:8.5, sla5:44, sla10:68, sla15:84, tme:7.4, tma:16.5, fteMin:17, fteMed:22.7, fteMax:29, taxaOcp:84, aderencia:79, fc:false },
  { m:"Jan/26", senhasRet:5940, senhasAte:5174, volAbn:766,  pctAbn:12.9, pctOver:13.2, pctInc:7.1, sla5:49, sla10:73, sla15:88, tme:6.6, tma:14.8, fteMin:16, fteMed:20.9, fteMax:26, taxaOcp:74, aderencia:85, fc:false },
  { m:"Fev/26", senhasRet:5680, senhasAte:4993, volAbn:687,  pctAbn:12.1, pctOver:12.8, pctInc:6.8, sla5:50, sla10:74, sla15:89, tme:6.4, tma:14.2, fteMin:15, fteMed:20.3, fteMax:25, taxaOcp:72, aderencia:86, fc:false },
  { m:"Mar/26", senhasRet:6100, senhasAte:5399, volAbn:701,  pctAbn:11.5, pctOver:12.0, pctInc:6.5, sla5:51, sla10:75, sla15:90, tme:6.2, tma:14.0, fteMin:16, fteMed:21.0, fteMax:27, taxaOcp:75, aderencia:87, fc:true },
  { m:"Abr/26", senhasRet:6400, senhasAte:5709, volAbn:691,  pctAbn:10.8, pctOver:11.2, pctInc:6.1, sla5:53, sla10:77, sla15:91, tme:6.0, tma:13.5, fteMin:17, fteMed:21.5, fteMax:27, taxaOcp:77, aderencia:88, fc:true },
];

const REGIONAIS = ["Todas","Norte","Nordeste","Centro-Oeste","Sudeste","Sul","Capital SP","Interior SP","Rio"];
const CURR = DATA[11]; // Fev/26
const PREV = DATA[10]; // Jan/26

/* ═══════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════ */
function fmt(v: number, dec = 1) { return v.toFixed(dec); }
function fmtInt(v: number) { return v.toLocaleString("pt-BR"); }

function metaColor(val: number, meta: number, invert = false) {
  const ok = invert ? val <= meta : val >= meta;
  return ok ? C.lime : C.hotPink;
}

/* ═══════════════════════════════════════════════════════
   SUBCOMPONENTS
═══════════════════════════════════════════════════════ */
function KpiCard({ label, value, unit, meta, metaLabel, delta, deltaLabel, good, icon, accentColor }: {
  label: string; value: string; unit: string; meta?: string; metaLabel?: string;
  delta?: string; deltaLabel?: string; good?: boolean; icon?: React.ReactNode; accentColor: string;
}) {
  return (
    <div style={{ backgroundColor: C.card, borderRadius: 12, padding: "14px 16px", border: `1px solid ${C.border}`, borderTop: `3px solid ${accentColor}`, display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "0.63rem", fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: "0.06em", color: C.muted }}>{label}</span>
        {meta && <span style={{ fontSize: "0.58rem", fontWeight: 700, color: C.gray, backgroundColor: C.bg, padding: "1px 7px", borderRadius: 99 }}>Meta {metaLabel}</span>}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <span style={{ fontSize: "1.65rem", fontWeight: 900, color: C.text, lineHeight: 1 }}>{value}</span>
        <span style={{ fontSize: "0.75rem", fontWeight: 700, color: C.muted }}>{unit}</span>
      </div>
      {delta && (
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {good === true  && <TrendingDown size={11} color={C.lime}/>}
          {good === false && <TrendingUp   size={11} color={C.hotPink}/>}
          {good === undefined && <Minus size={11} color={C.gray}/>}
          <span style={{ fontSize: "0.65rem", fontWeight: 700, color: good === true ? C.lime : good === false ? C.hotPink : C.gray }}>
            {delta} {deltaLabel}
          </span>
        </div>
      )}
      {icon && <div style={{ marginTop: 2, color: accentColor, opacity: 0.4 }}>{icon}</div>}
    </div>
  );
}

function SectionHeader({ n, title, subtitle, color, info }: { n: number; title: string; subtitle: string; color: string; info?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
      <div style={{ width: 30, height: 30, borderRadius: "50%", backgroundColor: color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.8rem", fontWeight: 900, flexShrink: 0 }}>{n}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <p style={{ margin: 0, fontSize: "0.72rem", fontWeight: 900, color: C.text, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>{title}</p>
          {info && <ChartInfo title={title} text={info} position="right"/>}
        </div>
        <p style={{ margin: 0, fontSize: "0.68rem", color: C.muted, marginTop: 2 }}>{subtitle}</p>
      </div>
    </div>
  );
}

function ToggleBtn({ active, onClick, children, color }: { active: boolean; onClick: () => void; children: React.ReactNode; color?: string }) {
  const c = color || C.purple;
  return (
    <button onClick={onClick} style={{
      padding: "5px 13px", borderRadius: 99, border: `1.5px solid ${active ? c : C.border}`,
      backgroundColor: active ? c : C.card, color: active ? "#fff" : C.muted,
      fontSize: "0.7rem", fontWeight: 700, cursor: "pointer", transition: "all .15s",
    }}>{children}</button>
  );
}

function CheckBtn({ active, onClick, children, color }: { active: boolean; onClick: () => void; children: React.ReactNode; color?: string }) {
  const c = color || C.purple;
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 5,
      padding: "4px 11px", borderRadius: 7, border: `1px solid ${active ? c + "60" : C.border}`,
      backgroundColor: active ? c + "10" : "transparent", color: active ? c : C.muted,
      fontSize: "0.7rem", fontWeight: 700, cursor: "pointer",
    }}>
      {active ? <CheckSquare size={12}/> : <Square size={12}/>}
      {children}
    </button>
  );
}

function RowLabel({ label }: { label: string }) {
  return <span style={{ fontSize: "0.62rem", fontWeight: 800, color: C.muted, textTransform: "uppercase" as const, letterSpacing: "0.07em", marginRight: 6, whiteSpace: "nowrap" as const }}>{label}</span>;
}

function SCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: C.card, borderRadius: 14, border: `1px solid ${C.border}`, padding: "20px 22px" }}>
      {children}
    </div>
  );
}

function MetaPill({ label, color }: { label: string; color: string }) {
  return (
    <span style={{ fontSize: "0.58rem", fontWeight: 800, color, backgroundColor: color + "18", border: `1px solid ${color}40`, padding: "1px 8px", borderRadius: 99 }}>{label}</span>
  );
}

/* ─── Custom Tooltip genérico ─── */
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const isFc = payload[0]?.payload?.fc;
  return (
    <div style={{ backgroundColor: "#fff", border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", fontSize: "0.72rem", boxShadow: "0 4px 16px rgba(102,0,153,.12)", minWidth: 160 }}>
      <p style={{ margin: "0 0 6px", fontWeight: 800, color: C.text, display: "flex", alignItems: "center", gap: 6 }}>
        {label}
        {isFc && <span style={{ fontSize: "0.58rem", fontWeight: 700, color: C.amber, backgroundColor: C.amber + "20", padding: "1px 6px", borderRadius: 99 }}>FORECAST</span>}
      </p>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 3 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: p.color, flexShrink: 0 }}/>
          <span style={{ color: C.muted }}>{p.name}:</span>
          <span style={{ fontWeight: 800, color: C.text }}>{typeof p.value === "number" ? p.value.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) : p.value}</span>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN — DashboardV7
═══════════════════════════════════════════════════════ */
export function DashboardV7({ onNavigate }: { onNavigate?: (v: string) => void }) {
  const [regional, setRegional] = useState("Todas");
  const [tipoDia, setTipoDia] = useState<"todos"|"normal"|"feriado">("todos");

  // Section 1 — Fluxo
  const [fluxoBars, setFluxoBars] = useState<Set<string>>(new Set(["ret", "ate"]));
  const [fluxoLine, setFluxoLine] = useState<"pctAbn"|"pctOver"|"none">("pctAbn");

  // Section 2 — SLA
  const [slaFilter, setSlaFilter] = useState<"all"|"5"|"10"|"15">("all");
  const [slaSecondary, setSlaSecondary] = useState<"abn"|"none">("abn");

  // Section 3 — TME vs TMA
  const [tmeSecondary, setTmeSecondary] = useState<"abn"|"none">("none");

  // Section 4 — FTE
  const [fteBars, setFteBars] = useState<Set<string>>(new Set(["min","med","max"]));
  const [fteSecondary, setFteSecondary] = useState<"ocp"|"ade"|"none">("ocp");

  const toggleSet = (set: Set<string>, key: string, setter: (s: Set<string>) => void) => {
    const next = new Set(set);
    if (next.has(key)) { if (next.size > 1) next.delete(key); } else next.add(key);
    setter(next);
  };

  /* ── KPI deltas ── */
  const kpis = [
    { label: "% Abandono", value: fmt(CURR.pctAbn), unit: "%", metaLabel: "≤8%", delta: fmt(Math.abs(CURR.pctAbn - PREV.pctAbn)) + "pp", deltaLabel: "vs jan", good: CURR.pctAbn < PREV.pctAbn, accentColor: CURR.pctAbn <= 8 ? C.lime : C.hotPink },
    { label: "SLA 10min",  value: fmt(CURR.sla10), unit: "%", metaLabel: "≥80%", delta: fmt(Math.abs(CURR.sla10 - PREV.sla10)) + "pp", deltaLabel: "vs jan", good: CURR.sla10 > PREV.sla10, accentColor: CURR.sla10 >= 80 ? C.lime : C.amber },
    { label: "TME",        value: fmt(CURR.tme), unit: "min", delta: fmt(Math.abs(CURR.tme - PREV.tme)) + "min", deltaLabel: "vs jan", good: CURR.tme < PREV.tme, accentColor: C.purpleMd },
    { label: "TMA",        value: fmt(CURR.tma), unit: "min", delta: fmt(Math.abs(CURR.tma - PREV.tma)) + "min", deltaLabel: "vs jan", good: CURR.tma < PREV.tma, accentColor: C.lavender },
    { label: "FTE Médio",  value: fmt(CURR.fteMed), unit: "pessoas", delta: fmt(Math.abs(CURR.fteMed - PREV.fteMed)), deltaLabel: "vs jan", good: undefined, accentColor: C.orange },
    { label: "Taxa de Ocp",value: fmt(CURR.taxaOcp), unit: "%", metaLabel: "≤80%", delta: fmt(Math.abs(CURR.taxaOcp - PREV.taxaOcp)) + "pp", deltaLabel: "vs jan", good: CURR.taxaOcp < PREV.taxaOcp, accentColor: CURR.taxaOcp <= 80 ? C.sage : C.crimson },
  ];

  const fcStart = "Mar/26";
  const fcEnd   = "Abr/26";

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", fontFamily: "Segoe UI, Arial, sans-serif" }}>

      {/* ── HEADER ── */}
      <div style={{ backgroundColor: C.card, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "14px 28px" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 12 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 2 }}>
                <div style={{ width: 4, height: 28, backgroundColor: C.purple, borderRadius: 2 }}/>
                <div>
                  <p style={{ margin: 0, fontSize: "1.05rem", fontWeight: 900, color: C.text }}>Visão de Gestão Mensal</p>
                  <p style={{ margin: 0, fontSize: "0.68rem", color: C.muted }}>Fluxo · SLA · Produtividade · FTE · Forecast 2 meses | Atualizado em 06/03/2026</p>
                </div>
              </div>
            </div>

            {/* Ecosystem pills */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {onNavigate
                ? <DashNavBar current="dashboardv7" onNavigate={onNavigate as any} theme="light"/>
                : <>
                    <span style={{ fontSize: "0.6rem", fontWeight: 700, color: C.muted, marginRight: 4 }}>Visões:</span>
                    {[
                      { label: "⚡ V6 Executivo",   active: false },
                      { label: "📋 V7 Gestão ★",    active: true  },
                      { label: "🔍 V4 Detalhado",   active: false },
                    ].map(v => (
                      <span key={v.label} style={{
                        padding: "3px 10px", borderRadius: 99, fontSize: "0.65rem", fontWeight: 700,
                        backgroundColor: v.active ? C.purple : C.bg,
                        color: v.active ? "#fff" : C.muted,
                        border: `1px solid ${v.active ? C.purple : C.border}`,
                      }}>{v.label}</span>
                    ))}
                  </>
              }
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 12, flexWrap: "wrap" as const }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: "0.65rem", fontWeight: 700, color: C.muted }}>Regional:</span>
              <select value={regional} onChange={e => setRegional(e.target.value)}
                style={{ fontSize: "0.72rem", fontWeight: 700, color: C.text, border: `1px solid ${C.border}`, borderRadius: 7, padding: "4px 10px", backgroundColor: C.bg, cursor: "pointer" }}>
                {REGIONAIS.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ fontSize: "0.65rem", fontWeight: 700, color: C.muted }}>Período:</span>
              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: C.text, border: `1px solid ${C.border}`, borderRadius: 7, padding: "4px 12px", backgroundColor: C.bg }}>Mar/25 → Fev/26</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: "0.65rem", fontWeight: 700, color: C.muted }}>Tipo de dia:</span>
              {(["todos","normal","feriado"] as const).map(t => (
                <ToggleBtn key={t} active={tipoDia === t} onClick={() => setTipoDia(t)} color={C.purpleDk}>
                  {t === "todos" ? "Todos" : t === "normal" ? "☀ Dia Normal" : "📅 Feriado"}
                </ToggleBtn>
              ))}
            </div>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: C.purple + "40", border: `1.5px dashed ${C.purple}` }}/>
              <span style={{ fontSize: "0.62rem", color: C.muted, fontWeight: 600 }}>= Forecast (Mar–Abr/26)</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "20px 28px", display: "flex", flexDirection: "column", gap: 18 }}>

        {/* ── KPI ROW ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {[
            { label: "% Abandono",  value: fmt(CURR.pctAbn),    unit: "%",       meta: "Meta ≤8%",  accentColor: CURR.pctAbn <= 8 ? C.lime : C.hotPink,     delta: fmt(Math.abs(CURR.pctAbn - PREV.pctAbn))+"pp",  deltaLabel:"vs jan", deltaDir: (CURR.pctAbn < PREV.pctAbn ? "up-good" : "up-bad") as any, info: "% de clientes que saíram da fila antes de ser atendidos. Meta: ≤8% ao mês." },
            { label: "SLA 10min",   value: fmt(CURR.sla10),     unit: "%",       meta: "Meta ≥80%", accentColor: CURR.sla10 >= 80 ? C.lime : C.amber,          delta: fmt(Math.abs(CURR.sla10 - PREV.sla10))+"pp",   deltaLabel:"vs jan", deltaDir: (CURR.sla10 > PREV.sla10 ? "up-good" : "up-bad") as any, info: "% de clientes atendidos em até 10 minutos. Meta: ≥80% ao mês." },
            { label: "TME",         value: fmt(CURR.tme),       unit: "min",     meta: undefined,   accentColor: C.purpleMd,                                   delta: fmt(Math.abs(CURR.tme - PREV.tme))+"min",      deltaLabel:"vs jan", deltaDir: (CURR.tme < PREV.tme ? "up-good" : "up-bad") as any, info: "Tempo Médio de Espera — do momento que o cliente retira a senha até iniciar o atendimento." },
            { label: "TMA",         value: fmt(CURR.tma),       unit: "min",     meta: undefined,   accentColor: C.lavender,                                   delta: fmt(Math.abs(CURR.tma - PREV.tma))+"min",      deltaLabel:"vs jan", deltaDir: (CURR.tma < PREV.tma ? "up-good" : "up-bad") as any, info: "Tempo Médio de Atendimento — duração da interação do cliente com o atendente." },
            { label: "FTE Médio",   value: fmt(CURR.fteMed),    unit: "pessoas", meta: undefined,   accentColor: C.orange,                                     delta: fmt(Math.abs(CURR.fteMed - PREV.fteMed)),      deltaLabel:"vs jan", deltaDir: "neutral" as any, info: "Força de Trabalho Efetiva — média de atendentes logados no sistema por dia no mês." },
            { label: "Taxa de Ocp", value: fmt(CURR.taxaOcp),   unit: "%",       meta: "Meta ≤80%", accentColor: CURR.taxaOcp <= 80 ? C.sage : CURR.taxaOcp < 100 ? C.orange : C.crimson, delta: fmt(Math.abs(CURR.taxaOcp - PREV.taxaOcp))+"pp", deltaLabel:"vs jan", deltaDir: (CURR.taxaOcp < PREV.taxaOcp ? "up-good" : "up-bad") as any, info: "% da capacidade de atendimento utilizada. Ideal: 61–80%. Crítico: ≥100%." },
          ].map((k, i) => (
            <SharedKpiCard
              key={i}
              label={k.label}
              value={k.value}
              unit={k.unit}
              meta={k.meta}
              accentColor={k.accentColor}
              delta={k.delta}
              deltaLabel={k.deltaLabel}
              deltaDir={k.deltaDir}
              info={k.info}
            />
          ))}
        </div>

        {/* ════════════════════════════════════
            SECTION 1 — FLUXO DE DEMANDA + FORECAST
        ════════════════════════════════════ */}
        <SCard>
          <SectionHeader n={1} title="Fluxo de Demanda" subtitle="Volume mensal de senhas com previsão dos próximos 2 meses" color={C.purple} info={"Barras = volume de senhas (retiradas, atendidas, abandonadas).\nLinha = indicador secundário no eixo da direita.\nZona sombreada = Forecast (Mar–Abr/26), projetado com base na sazonalidade histórica."}/>

          {/* Toggles */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 14, flexWrap: "wrap" as const }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RowLabel label="Barras"/>
              {([
                { k: "ret", label: "Senhas Retiradas", c: C.purple },
                { k: "ate", label: "Senhas Atendidas", c: C.lavender },
                { k: "abn", label: "Vol. Abandonadas",  c: C.hotPink },
              ]).map(b => (
                <CheckBtn key={b.k} active={fluxoBars.has(b.k)} onClick={() => toggleSet(fluxoBars, b.k, setFluxoBars)} color={b.c}>
                  {b.label}
                </CheckBtn>
              ))}
            </div>
            <div style={{ width: 1, height: 28, backgroundColor: C.border }}/>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RowLabel label="Linha"/>
              {([
                { k: "pctAbn", label: "% Abandono",  c: C.crimson },
                { k: "pctOver", label: "% Overlay",   c: C.orange },
                { k: "none",   label: "Nenhum",       c: C.gray },
              ] as { k: "pctAbn"|"pctOver"|"none"; label: string; c: string }[]).map(l => (
                <ToggleBtn key={l.k} active={fluxoLine === l.k} onClick={() => setFluxoLine(l.k)} color={l.c}>
                  {l.label}
                </ToggleBtn>
              ))}
              {fluxoLine !== "none" && (
                <span style={{ fontSize: "0.62rem", color: C.muted }}>— eixo secundário (direita)</span>
              )}
            </div>
          </div>

          {/* Metas rápidas */}
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <MetaPill label={`Meta % ABN ≤8%`}  color={C.hotPink}/>
            <MetaPill label={`Média período ABN: ${fmt(DATA.filter(d=>!d.fc).reduce((s,d)=>s+d.pctAbn,0)/12)}%`} color={C.muted}/>
            {fluxoLine === "pctOver" && <MetaPill label="Meta Overlay ≤10%" color={C.orange}/>}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={DATA} margin={{ top: 10, right: fluxoLine !== "none" ? 50 : 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
              <XAxis dataKey="m" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="left" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false} tickFormatter={v => fmtInt(v)}/>
              {fluxoLine !== "none" && (
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: fluxoLine === "pctAbn" ? C.crimson : C.orange }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} domain={[0, 25]}/>
              )}
              <Tooltip content={<ChartTooltip/>}/>
              <ReferenceArea yAxisId="left" x1={fcStart} x2={fcEnd} fill={C.purple} fillOpacity={0.05} stroke={C.purple} strokeOpacity={0.2} strokeDasharray="4 4"/>

              {fluxoBars.has("ret") && (
                <Bar yAxisId="left" dataKey="senhasRet" name="Senhas Retiradas" barSize={18} radius={[3,3,0,0]}>
                  {DATA.map((d, i) => <Cell key={i} fill={d.fc ? C.purple + "55" : C.purple}/>)}
                </Bar>
              )}
              {fluxoBars.has("ate") && (
                <Bar yAxisId="left" dataKey="senhasAte" name="Senhas Atendidas" barSize={18} radius={[3,3,0,0]}>
                  {DATA.map((d, i) => <Cell key={i} fill={d.fc ? C.lavender + "55" : C.lavender}/>)}
                </Bar>
              )}
              {fluxoBars.has("abn") && (
                <Bar yAxisId="left" dataKey="volAbn" name="Vol. Abandonadas" barSize={18} radius={[3,3,0,0]}>
                  {DATA.map((d, i) => <Cell key={i} fill={d.fc ? C.hotPink + "55" : C.hotPink}/>)}
                </Bar>
              )}
              {fluxoLine === "pctAbn" && (
                <Line yAxisId="right" dataKey="pctAbn" name="% Abandono" stroke={C.crimson} strokeWidth={2.5} dot={{ r: 3, fill: C.crimson }} activeDot={{ r: 5 }}/>
              )}
              {fluxoLine === "pctAbn" && (
                <ReferenceLine yAxisId="right" y={8} stroke={C.crimson} strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: "Meta 8%", fill: C.crimson, fontSize: 9, fontWeight: 700 }}/>
              )}
              {fluxoLine === "pctOver" && (
                <Line yAxisId="right" dataKey="pctOver" name="% Overlay" stroke={C.orange} strokeWidth={2.5} dot={{ r: 3, fill: C.orange }} activeDot={{ r: 5 }}/>
              )}
              {fluxoLine === "pctOver" && (
                <ReferenceLine yAxisId="right" y={10} stroke={C.orange} strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: "Meta 10%", fill: C.orange, fontSize: 9, fontWeight: 700 }}/>
              )}
            </ComposedChart>
          </ResponsiveContainer>

          {/* Legenda do forecast */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8, fontSize: "0.65rem", color: C.muted, justifyContent: "flex-end" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 16, height: 10, borderRadius: 2, backgroundColor: C.purple }}/>
              <span>Realizado</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 16, height: 10, borderRadius: 2, backgroundColor: C.purple + "55", border: "1.5px dashed " + C.purple }}/>
              <span>Forecast</span>
            </div>
            {fluxoLine !== "none" && (
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 16, height: 2, backgroundColor: fluxoLine === "pctAbn" ? C.crimson : C.orange }}/>
                <span>{fluxoLine === "pctAbn" ? "% Abandono (eixo dir.)" : "% Overlay (eixo dir.)"}</span>
              </div>
            )}
          </div>
        </SCard>

        {/* ════════════════════════════════════
            SECTION 2 — SLA COM % ABANDONO
        ════════════════════════════════════ */}
        <SCard>
          <SectionHeader n={2} title="Nível de Serviço (SLA) com % Abandono" subtitle="% de clientes atendidos em até N min — eixo secundário: % Abandono" color={C.purpleMd} info={"SLA = % de clientes atendidos dentro do tempo-meta.\n5min: meta 60% · 10min: meta 80% · 15min: meta 90%\nEixo secundário (direita): % Abandono · meta ≤8%."}/>

          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 14, flexWrap: "wrap" as const }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RowLabel label="SLA"/>
              {([
                { k: "all", label: "Todas" },
                { k: "5",   label: "5 min" },
                { k: "10",  label: "10 min" },
                { k: "15",  label: "15 min" },
              ] as { k: typeof slaFilter; label: string }[]).map(f => (
                <ToggleBtn key={f.k} active={slaFilter === f.k} onClick={() => setSlaFilter(f.k)} color={C.purpleMd}>{f.label}</ToggleBtn>
              ))}
            </div>
            <div style={{ width: 1, height: 28, backgroundColor: C.border }}/>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RowLabel label="Eixo Sec."/>
              <ToggleBtn active={slaSecondary === "abn"} onClick={() => setSlaSecondary(slaSecondary === "abn" ? "none" : "abn")} color={C.crimson}>% Abandono</ToggleBtn>
              <ToggleBtn active={slaSecondary === "none"} onClick={() => setSlaSecondary("none")} color={C.gray}>Nenhum</ToggleBtn>
            </div>
          </div>

          <div style={{ display: "flex", gap: 14, marginBottom: 12, flexWrap: "wrap" as const }}>
            {(slaFilter === "all" || slaFilter === "5")  && <MetaPill label="Meta SLA 5min: 60%"  color={C.lavender}/>}
            {(slaFilter === "all" || slaFilter === "10") && <MetaPill label="Meta SLA 10min: 80%" color={C.purpleMd}/>}
            {(slaFilter === "all" || slaFilter === "15") && <MetaPill label="Meta SLA 15min: 90%" color={C.lime}/>}
            {slaSecondary === "abn" && <MetaPill label="Meta % ABN ≤8%" color={C.crimson}/>}
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={DATA} margin={{ top: 10, right: slaSecondary === "abn" ? 50 : 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
              <XAxis dataKey="m" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="left" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false} domain={[30, 100]} tickFormatter={v => v + "%"}/>
              {slaSecondary === "abn" && (
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: C.crimson }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} domain={[0, 25]}/>
              )}
              <Tooltip content={<ChartTooltip/>}/>
              <ReferenceArea yAxisId="left" x1={fcStart} x2={fcEnd} fill={C.purpleMd} fillOpacity={0.05} stroke={C.purpleMd} strokeOpacity={0.2} strokeDasharray="4 4"/>

              {(slaFilter === "all" || slaFilter === "5") && <>
                <Line yAxisId="left" dataKey="sla5" name="SLA 5min" stroke={C.lavender} strokeWidth={2} dot={{ r: 2.5, fill: C.lavender }} activeDot={{ r: 5 }} strokeDasharray={slaFilter === "all" ? "5 5" : "0"}/>
                <ReferenceLine yAxisId="left" y={60} stroke={C.lavender} strokeDasharray="4 4" strokeOpacity={0.4} label={{ value: "60%", fill: C.lavender, fontSize: 9, fontWeight: 700 }}/>
              </>}
              {(slaFilter === "all" || slaFilter === "10") && <>
                <Line yAxisId="left" dataKey="sla10" name="SLA 10min" stroke={C.purpleMd} strokeWidth={2.5} dot={{ r: 3, fill: C.purpleMd }} activeDot={{ r: 5 }}/>
                <ReferenceLine yAxisId="left" y={80} stroke={C.purpleMd} strokeDasharray="4 4" strokeOpacity={0.4} label={{ value: "80%", fill: C.purpleMd, fontSize: 9, fontWeight: 700 }}/>
              </>}
              {(slaFilter === "all" || slaFilter === "15") && <>
                <Line yAxisId="left" dataKey="sla15" name="SLA 15min" stroke={C.lime} strokeWidth={2} dot={{ r: 2.5, fill: C.lime }} activeDot={{ r: 5 }}/>
                <ReferenceLine yAxisId="left" y={90} stroke={C.lime} strokeDasharray="4 4" strokeOpacity={0.4} label={{ value: "90%", fill: C.lime, fontSize: 9, fontWeight: 700 }}/>
              </>}
              {slaSecondary === "abn" && (
                <Line yAxisId="right" dataKey="pctAbn" name="% Abandono" stroke={C.crimson} strokeWidth={2} strokeDasharray="6 3" dot={{ r: 2.5, fill: C.crimson }} activeDot={{ r: 5 }}/>
              )}
              {slaSecondary === "abn" && (
                <ReferenceLine yAxisId="right" y={8} stroke={C.crimson} strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: "ABN 8%", fill: C.crimson, fontSize: 9, fontWeight: 700 }}/>
              )}
            </ComposedChart>
          </ResponsiveContainer>

          <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: "0.65rem", color: C.muted, flexWrap: "wrap" as const }}>
            {(slaFilter === "all" || slaFilter === "5")  && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 16, height: 2, background: C.lavender }}/> SLA 5min ø {fmt(DATA.filter(d=>!d.fc).reduce((s,d)=>s+d.sla5,0)/12)}%</span>}
            {(slaFilter === "all" || slaFilter === "10") && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 16, height: 2, background: C.purpleMd }}/> SLA 10min ø {fmt(DATA.filter(d=>!d.fc).reduce((s,d)=>s+d.sla10,0)/12)}%</span>}
            {(slaFilter === "all" || slaFilter === "15") && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 16, height: 2, background: C.lime }}/> SLA 15min ø {fmt(DATA.filter(d=>!d.fc).reduce((s,d)=>s+d.sla15,0)/12)}%</span>}
            {slaSecondary === "abn" && <span style={{ display: "flex", alignItems: "center", gap: 5, color: C.crimson }}><div style={{ width: 16, height: 2, background: C.crimson }}/> % Abandono — eixo secundário (direita)</span>}
          </div>
        </SCard>

        {/* ════════════════════════════════════
            SECTION 3 — TME vs TMA + % ABANDONO
        ════════════════════════════════════ */}
        <SCard>
          <SectionHeader n={3} title="Produtividade — TME vs TMA" subtitle="Tempo Médio de Espera e de Atendimento (min) · Área = gap operacional · Opção de sobrepor % Abandono" color={C.hotPink} info={"TME = Tempo Médio de Espera (da retirada da senha até iniciar atendimento).\nTMA = Tempo Médio de Atendimento.\nÁrea colorida = gap entre os dois tempos (visualiza a carga sobre os atendentes).\nEixo secundário (direita): % Abandono."}/>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap" as const, gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RowLabel label="Eixo Secundário"/>
              <ToggleBtn active={tmeSecondary === "abn"} onClick={() => setTmeSecondary(tmeSecondary === "abn" ? "none" : "abn")} color={C.crimson}>% Abandono</ToggleBtn>
              <ToggleBtn active={tmeSecondary === "none"} onClick={() => setTmeSecondary("none")} color={C.gray}>Nenhum</ToggleBtn>
            </div>
            <div style={{ display: "flex", gap: 14, fontSize: "0.7rem", fontWeight: 700 }}>
              <span style={{ color: C.purpleMd }}>TME ø {fmt(DATA.filter(d=>!d.fc).reduce((s,d)=>s+d.tme,0)/12)} min</span>
              <span style={{ color: C.hotPink }}>TMA ø {fmt(DATA.filter(d=>!d.fc).reduce((s,d)=>s+d.tma,0)/12)} min</span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={DATA} margin={{ top: 10, right: tmeSecondary === "abn" ? 50 : 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
              <XAxis dataKey="m" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="left" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false} domain={[0, 25]} tickFormatter={v => v + "m"}/>
              {tmeSecondary === "abn" && (
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: C.crimson }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} domain={[0, 25]}/>
              )}
              <Tooltip content={<ChartTooltip/>}/>
              <ReferenceArea yAxisId="left" x1={fcStart} x2={fcEnd} fill={C.hotPink} fillOpacity={0.04} stroke={C.hotPink} strokeOpacity={0.15} strokeDasharray="4 4"/>

              {/* Area gap TMA */}
              <Area yAxisId="left" dataKey="tma" name="TMA" fill={C.hotPink} fillOpacity={0.08} stroke="none" baseLine={0}/>
              {/* Area gap TME */}
              <Area yAxisId="left" dataKey="tme" name="TME" fill={C.purpleMd} fillOpacity={0.15} stroke="none" baseLine={0}/>

              <Line yAxisId="left" dataKey="tma" name="TMA (atend.)" stroke={C.hotPink} strokeWidth={2.5} dot={{ r: 3, fill: C.hotPink }} activeDot={{ r: 5 }}/>
              <Line yAxisId="left" dataKey="tme" name="TME (espera)" stroke={C.purpleMd} strokeWidth={2.5} dot={{ r: 3, fill: C.purpleMd }} activeDot={{ r: 5 }}/>

              {tmeSecondary === "abn" && (
                <Line yAxisId="right" dataKey="pctAbn" name="% Abandono" stroke={C.crimson} strokeWidth={2} strokeDasharray="5 3" dot={{ r: 2.5, fill: C.crimson }} activeDot={{ r: 5 }}/>
              )}
              {tmeSecondary === "abn" && (
                <ReferenceLine yAxisId="right" y={8} stroke={C.crimson} strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: "ABN 8%", fill: C.crimson, fontSize: 9, fontWeight: 700 }}/>
              )}
            </ComposedChart>
          </ResponsiveContainer>

          <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: "0.65rem", color: C.muted, flexWrap: "wrap" as const }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 16, height: 2, background: C.purpleMd }}/> TME — Tempo Médio de Espera</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 16, height: 2, background: C.hotPink }}/> TMA — Tempo Médio de Atendimento</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 16, height: 8, background: C.hotPink, opacity: 0.15, borderRadius: 2 }}/> Área = gap operacional</span>
            {tmeSecondary === "abn" && <span style={{ display: "flex", alignItems: "center", gap: 5, color: C.crimson }}><div style={{ width: 16, height: 2, background: C.crimson }}/> % Abandono — eixo dir.</span>}
          </div>
        </SCard>

        {/* ════════════════════════════════════
            SECTION 4 — FTE & TAXA DE OCUPAÇÃO
        ════════════════════════════════════ */}
        <SCard>
          <SectionHeader n={4} title="Força de Trabalho (FTE) & Taxa de Ocupação" subtitle="Escalado / Logado / Ocupado — % Aderência e % Ocupação como eixo secundário" color={C.orange} info={"FTE Mínimo / Médio / Máximo = range de pessoas logadas por mês.\n% Ocupação = proporção de capacidade de atendimento utilizada · meta ≤80%.\n% Aderência = % do tempo em que os atendentes estavam logados conforme escala · meta ≥85%."}/>

          {/* Mini KPIs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16 }}>
            {[
              { label: "FTE Mínimo",  value: Math.min(...DATA.filter(d=>!d.fc).map(d=>d.fteMin)), unit: "pessoas", color: C.lavender },
              { label: "FTE Médio",   value: parseFloat(fmt(DATA.filter(d=>!d.fc).reduce((s,d)=>s+d.fteMed,0)/12)), unit: "pessoas", color: C.purpleMd },
              { label: "FTE Máximo",  value: Math.max(...DATA.filter(d=>!d.fc).map(d=>d.fteMax)), unit: "pessoas", color: C.hotPink },
              { label: "FTE Atual",   value: CURR.fteMed, unit: "pessoas", color: C.orange },
            ].map((f, i) => (
              <div key={i} style={{ backgroundColor: C.bg, borderRadius: 10, padding: "10px 14px", border: `1px solid ${C.border}`, borderLeft: `3px solid ${f.color}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Users size={12} color={f.color}/>
                  <span style={{ fontSize: "0.62rem", fontWeight: 700, color: C.muted, textTransform: "uppercase" as const }}>{f.label}</span>
                </div>
                <p style={{ margin: "4px 0 0", fontSize: "1.4rem", fontWeight: 900, color: f.color }}>{f.value} <span style={{ fontSize: "0.7rem", fontWeight: 600, color: C.muted }}>{f.unit}</span></p>
              </div>
            ))}
          </div>

          {/* Toggles */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 14, flexWrap: "wrap" as const }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RowLabel label="Eixo Principal"/>
              {([
                { k: "min", label: "FTE Mínimo",  c: C.lavender },
                { k: "med", label: "FTE Médio",   c: C.purpleMd },
                { k: "max", label: "FTE Máximo",  c: C.hotPink  },
              ]).map(b => (
                <CheckBtn key={b.k} active={fteBars.has(b.k)} onClick={() => toggleSet(fteBars, b.k, setFteBars)} color={b.c}>{b.label}</CheckBtn>
              ))}
            </div>
            <div style={{ width: 1, height: 28, backgroundColor: C.border }}/>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RowLabel label="Eixo Secundário"/>
              {([
                { k: "ocp", label: "% Ocupação",  c: C.orange  },
                { k: "ade", label: "% Aderência", c: C.lime    },
                { k: "none", label: "Nenhum",     c: C.gray    },
              ] as { k: typeof fteSecondary; label: string; c: string }[]).map(s => (
                <ToggleBtn key={s.k} active={fteSecondary === s.k} onClick={() => setFteSecondary(s.k)} color={s.c}>{s.label}</ToggleBtn>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={DATA} margin={{ top: 10, right: fteSecondary !== "none" ? 50 : 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false}/>
              <XAxis dataKey="m" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false}/>
              <YAxis yAxisId="left" tick={{ fontSize: 10, fill: C.muted }} axisLine={false} tickLine={false} domain={[0, 40]} tickFormatter={v => v + " p"}/>
              {fteSecondary !== "none" && (
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: fteSecondary === "ocp" ? C.orange : C.lime }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} domain={[0, 110]}/>
              )}
              <Tooltip content={<ChartTooltip/>}/>
              <ReferenceArea yAxisId="left" x1={fcStart} x2={fcEnd} fill={C.orange} fillOpacity={0.05} stroke={C.orange} strokeOpacity={0.2} strokeDasharray="4 4"/>

              {fteBars.has("min") && (
                <Bar yAxisId="left" dataKey="fteMin" name="FTE Mínimo" barSize={14} radius={[3,3,0,0]}>
                  {DATA.map((d,i) => <Cell key={i} fill={d.fc ? C.lavender + "50" : C.lavender}/>)}
                </Bar>
              )}
              {fteBars.has("med") && (
                <Bar yAxisId="left" dataKey="fteMed" name="FTE Médio" barSize={14} radius={[3,3,0,0]}>
                  {DATA.map((d,i) => <Cell key={i} fill={d.fc ? C.purpleMd + "50" : C.purpleMd}/>)}
                </Bar>
              )}
              {fteBars.has("max") && (
                <Bar yAxisId="left" dataKey="fteMax" name="FTE Máximo" barSize={14} radius={[3,3,0,0]}>
                  {DATA.map((d,i) => <Cell key={i} fill={d.fc ? C.hotPink + "50" : C.hotPink}/>)}
                </Bar>
              )}
              {fteSecondary === "ocp" && (
                <Line yAxisId="right" dataKey="taxaOcp" name="% Ocupação" stroke={C.orange} strokeWidth={2.5} dot={{ r: 3, fill: C.orange }} activeDot={{ r: 5 }}/>
              )}
              {fteSecondary === "ocp" && (
                <ReferenceLine yAxisId="right" y={80} stroke={C.orange} strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: "Meta 80%", fill: C.orange, fontSize: 9, fontWeight: 700 }}/>
              )}
              {fteSecondary === "ade" && (
                <Line yAxisId="right" dataKey="aderencia" name="% Aderência" stroke={C.lime} strokeWidth={2.5} dot={{ r: 3, fill: C.lime }} activeDot={{ r: 5 }}/>
              )}
              {fteSecondary === "ade" && (
                <ReferenceLine yAxisId="right" y={85} stroke={C.lime} strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: "Meta 85%", fill: C.lime, fontSize: 9, fontWeight: 700 }}/>
              )}
            </ComposedChart>
          </ResponsiveContainer>

          <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: "0.65rem", color: C.muted, flexWrap: "wrap" as const }}>
            {fteBars.has("min") && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 12, height: 12, borderRadius: 2, background: C.lavender }}/> FTE Mínimo</span>}
            {fteBars.has("med") && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 12, height: 12, borderRadius: 2, background: C.purpleMd }}/> FTE Médio</span>}
            {fteBars.has("max") && <span style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 12, height: 12, borderRadius: 2, background: C.hotPink }}/> FTE Máximo</span>}
            {fteSecondary === "ocp" && <span style={{ display: "flex", alignItems: "center", gap: 5, color: C.orange }}><div style={{ width: 16, height: 2, background: C.orange }}/> % Ocupação — eixo dir.</span>}
            {fteSecondary === "ade" && <span style={{ display: "flex", alignItems: "center", gap: 5, color: C.lime }}><div style={{ width: 16, height: 2, background: C.lime }}/> % Aderência — eixo dir.</span>}
          </div>
        </SCard>

        {/* Rodapé */}
        <div style={{ textAlign: "center" as const, paddingBottom: 16 }}>
          <span style={{ fontSize: "0.62rem", color: C.muted }}>
            Visão de Gestão Mensal V7 · Ecossistema: <strong>V6 Executivo</strong> · <strong style={{ color: C.purple }}>V7 Gestão ★</strong> · <strong>V4 Detalhado</strong> · Paleta Vivo oficial
          </span>
        </div>

      </div>
    </div>
  );
}