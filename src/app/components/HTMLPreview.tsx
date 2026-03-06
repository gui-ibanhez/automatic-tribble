import { useState } from "react";
import { Eye, Code2, Copy, Check } from "lucide-react";

/* ─── HTML estático que espelha o output do DAX ─── */
const PREVIEW_HTML = `
<style>
*{box-sizing:border-box;margin:0;padding:0;}
.oc-lime{background:#82D400;}.oc-sage{background:#B2D682;}.oc-amber{background:#FFB84C;}
.oc-orange{background:#FF9900;}.oc-pink{background:#EB3C7D;}.oc-crimson{background:#CC3D70;}
.txt-lime{color:#82D400;font-weight:700;}.txt-sage{color:#6FAE5F;font-weight:700;}
.txt-amber{color:#D98A00;font-weight:700;}.txt-orange{color:#CC7A00;font-weight:700;}
.txt-pink{color:#EB3C7D;font-weight:700;}.txt-crimson{color:#CC3D70;font-weight:700;}
.heat-0{color:#82D400;font-weight:700;}.heat-1{color:#6FAE5F;font-weight:700;}
.heat-2{color:#D98A00;font-weight:700;}.heat-3{color:#CC7A00;font-weight:700;}
.heat-4{color:#EB3C7D;font-weight:700;}.heat-5{color:#CC3D70;font-weight:700;}
.dw{min-height:100vh;display:flex;flex-direction:column;background:#F5F4F8;font-family:Segoe UI,Arial,sans-serif;}
.panel{background:#fff;border-bottom:1px solid rgba(102,0,153,.07);padding:10px 18px 12px;box-shadow:0 1px 10px rgba(102,0,153,.03);}
.title-row{display:flex;align-items:center;gap:8px;margin-bottom:10px;}
.pstripe{width:4px;height:18px;border-radius:99px;background:#660099;flex-shrink:0;}
.title-txt{font-weight:900;font-size:14px;color:#380054;}
.ml{margin-left:auto;display:flex;align-items:center;gap:6px;}
.badge{display:inline-flex;align-items:center;background:#78009F;color:#fff;font-size:9px;font-weight:800;padding:2px 9px;border-radius:99px;letter-spacing:.07em;text-transform:uppercase;}
.dttxt{font-size:9px;color:#A6A6A6;}
.filters{display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap;margin-bottom:12px;}
.fp{display:flex;flex-direction:column;gap:2px;}
.fp-lbl{font-size:8px;font-weight:800;color:#660099;text-transform:uppercase;letter-spacing:.09em;}
.fp-btn{display:flex;align-items:center;gap:4px;border-radius:7px;border:1px solid rgba(102,0,153,.1);padding:3px 8px;font-size:10px;font-weight:600;color:#595959;background:#fff;white-space:nowrap;}
.tg{display:flex;flex-direction:column;gap:2px;}
.tg-row{display:flex;border-radius:7px;overflow:hidden;border:1px solid rgba(102,0,153,.1);}
.tg-btn{padding:3px 10px;font-size:10px;font-weight:700;border:none;background:#fff;color:#595959;}
.tg-on{background:#660099;color:#fff;}
.crit-btn{display:flex;align-items:center;gap:4px;padding:3px 10px;border-radius:7px;border:1px solid rgba(102,0,153,.1);background:#fff;color:#A6A6A6;font-size:10px;font-weight:700;}
.kpi-row{display:flex;gap:8px;flex-wrap:wrap;}
.kpi{flex:1;min-width:90px;padding:9px 12px;border-radius:11px;background:#fff;border:1px solid rgba(102,0,153,.06);box-shadow:0 1px 6px rgba(102,0,153,.02);}
.kpi-h{display:flex;align-items:center;gap:4px;margin-bottom:3px;}
.kpi-lbl{font-size:8px;font-weight:800;text-transform:uppercase;letter-spacing:.09em;color:#A6A6A6;}
.kpi-val{font-size:22px;font-weight:900;line-height:1;}
.tbl-area{flex:1;overflow:auto;padding:10px 14px 20px;}
.legend-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:7px 14px;background:#fff;border:1px solid rgba(102,0,153,.06);border-bottom:1px solid rgba(102,0,153,.05);border-radius:12px 12px 0 0;}
.lg{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.lg-lbl{font-size:8px;font-weight:800;color:#660099;text-transform:uppercase;letter-spacing:.08em;margin-right:2px;}
.lg-item{display:flex;align-items:center;gap:3px;}
.lg-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;}
.lg-txt{font-size:9px;font-weight:600;color:#595959;}
.lg-sep{color:#D1D1D1;font-size:10px;}
.heat-row{display:flex;align-items:center;gap:5px;}
.heat-lbl{font-size:8px;font-weight:800;color:#660099;text-transform:uppercase;letter-spacing:.08em;}
.heat-letters{display:flex;align-items:center;gap:2px;}
.heat-letters span{font-weight:900;font-size:11px;}
.heat-arr{color:#A6A6A6;font-size:8px;}
.tbl-box{background:#fff;border-radius:0 0 12px 12px;border:1px solid rgba(102,0,153,.06);border-top:none;box-shadow:0 2px 16px rgba(102,0,153,.03);overflow:hidden;}
.tbl-scroll{overflow-x:auto;}
table{border-collapse:collapse;width:100%;table-layout:fixed;min-width:1251px;font-family:Segoe UI,Arial,sans-serif;font-size:10px;}
tr.th-g th,tr.th-ids th,tr.th-avg th{background:#78009F;}
tr.th-g th{padding:5px 8px;text-align:center;color:rgba(255,255,255,.9);font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;}
tr.th-ids th{padding:4px 6px 1px;text-align:center;color:rgba(255,255,255,.85);font-size:9px;font-weight:700;}
tr.th-avg th{padding:1px 6px 6px;text-align:center;border-bottom:2px solid rgba(255,255,255,.12);}
th.col-int{width:82px;padding:6px 10px;text-align:center;vertical-align:middle;border-right:2px solid rgba(255,255,255,.15);color:rgba(255,255,255,.7);font-size:8px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;}
th.col-cn,td.col-cn{width:72px;padding:3px 6px;text-align:center;overflow:hidden;}
th.sep-col,td.sep-col{width:3px;min-width:3px;max-width:3px;padding:0;background:#d9c2ea!important;}
th.col-metric,td.col-metric{width:88px;padding:3px 4px;white-space:nowrap;overflow:hidden;}
th.col-metric-sm,td.col-metric-sm{width:52px;padding:3px 4px;white-space:nowrap;overflow:hidden;}
th.col-metric-vol,td.col-metric-vol{width:46px;padding:3px 4px;white-space:nowrap;overflow:hidden;}
th.col-metric-time,td.col-metric-time{width:58px;padding:3px 4px;white-space:nowrap;overflow:hidden;}
td{text-align:center;padding:3px 2px;border-bottom:1px solid rgba(102,0,153,.03);color:#595959;}
td.col-int-td{padding:5px 10px;border-right:1px solid rgba(102,0,153,.06);white-space:nowrap;}
tr.alt{background:#fafafa;}tr.norm{background:#fff;}
tr.hora-sep td{border-top:2px solid #D1D1D1;}
.bar-row{display:flex;align-items:center;justify-content:center;gap:4px;}
.bar-wrap{width:16px;height:4px;border-radius:99px;background:rgba(0,0,0,.09);overflow:hidden;flex-shrink:0;}
.bar-wrap-l{width:16px;height:4px;border-radius:99px;background:rgba(255,255,255,.2);overflow:hidden;flex-shrink:0;}
.bar{height:100%;border-radius:99px;}
.avg-cell{display:flex;flex-direction:column;align-items:center;gap:2px;}
.iv-row{display:flex;align-items:center;justify-content:center;gap:4px;}
.sep-dot{width:3px;height:3px;border-radius:50%;background:#B675CB;flex-shrink:0;display:inline-block;}
.iv-s{font-size:10px;font-family:monospace;font-weight:900;color:#660099;}
.iv-n{font-size:10px;font-family:monospace;font-weight:600;color:#595959;}
.dash{color:#D1D1D1;font-size:9px;}
</style>

<div class="dw">
<div class="panel">
  <div class="title-row">
    <div class="pstripe"></div>
    <span class="title-txt">Capacidade e Atendimento por Intervalo</span>
    <div class="ml"><span class="badge">v4</span><span class="dttxt">30/01/2026</span></div>
  </div>
  <div class="filters">
    <div class="fp"><span class="fp-lbl">Mês / Ano</span><div class="fp-btn">2026 + jan ▾</div></div>
    <div class="fp"><span class="fp-lbl">Dia Semana</span><div class="fp-btn">Todos ▾</div></div>
    <div class="fp"><span class="fp-lbl">Tipo Dia</span><div class="fp-btn">dia útil ▾</div></div>
    <div class="fp"><span class="fp-lbl">Data</span><div class="fp-btn">📅 30/01/26 ▾</div></div>
    <div class="fp"><span class="fp-lbl">Intervalo</span><div class="fp-btn">📅 30/01 – 30/01 ▾</div></div>
    <div class="tg"><span class="fp-lbl">Agregação</span><div class="tg-row"><button class="tg-btn tg-on">Acumulado</button><button class="tg-btn">DU</button></div></div>
    <div class="tg"><span class="fp-lbl">Ordem CNs</span><div class="tg-row"><button class="tg-btn tg-on">Numérica</button><button class="tg-btn">Entrada</button></div></div>
    <div class="fp"><span class="fp-lbl" style="color:transparent">.</span><div class="crit-btn">⚠ &gt;80%</div></div>
  </div>
  <div class="kpi-row">
    <div class="kpi"><div class="kpi-h"><span style="color:#D98A00">↗</span><span class="kpi-lbl">% Ocp Total</span></div><div class="kpi-val txt-amber">52.8%</div></div>
    <div class="kpi"><div class="kpi-h"><span style="color:#6FAE5F">⚠</span><span class="kpi-lbl">% Abn</span></div><div class="kpi-val" style="color:#6FAE5F">1.9%</div></div>
    <div class="kpi"><div class="kpi-h"><span style="color:#78009F">▦</span><span class="kpi-lbl">Volume Total</span></div><div class="kpi-val" style="color:#78009F">37</div></div>
    <div class="kpi"><div class="kpi-h"><span style="color:#CC7A00">⏱</span><span class="kpi-lbl">TMA (média)</span></div><div class="kpi-val txt-orange">39:20</div></div>
    <div class="kpi"><div class="kpi-h"><span style="color:#D98A00">⏰</span><span class="kpi-lbl">TME (média)</span></div><div class="kpi-val txt-amber">07:49</div></div>
  </div>
</div>

<div class="tbl-area">
  <div class="legend-bar">
    <div class="lg">
      <span class="lg-lbl">% Ocupação:</span>
      <div class="lg-item"><span class="lg-dot" style="background:#82D400"></span><span class="lg-txt">0% livre</span></div><span class="lg-sep">·</span>
      <div class="lg-item"><span class="lg-dot" style="background:#B2D682"></span><span class="lg-txt">1–40% baixa</span></div><span class="lg-sep">·</span>
      <div class="lg-item"><span class="lg-dot" style="background:#FFB84C"></span><span class="lg-txt">41–60% moderada</span></div><span class="lg-sep">·</span>
      <div class="lg-item"><span class="lg-dot" style="background:#FF9900"></span><span class="lg-txt">61–80% ideal</span></div><span class="lg-sep">·</span>
      <div class="lg-item"><span class="lg-dot" style="background:#EB3C7D"></span><span class="lg-txt">81–99% atenção</span></div><span class="lg-sep">·</span>
      <div class="lg-item"><span class="lg-dot" style="background:#CC3D70"></span><span class="lg-txt">≥100% ⚠️</span></div>
    </div>
    <div class="heat-row">
      <span class="heat-lbl">Calor (Abn/Vol/TMA/TME):</span>
      <div class="heat-letters"><span style="color:#82D400">A</span><span class="heat-arr">›</span><span style="color:#B2D682">A</span><span class="heat-arr">›</span><span style="color:#D98A00">A</span><span class="heat-arr">›</span><span style="color:#CC7A00">A</span><span class="heat-arr">›</span><span style="color:#EB3C7D">A</span><span class="heat-arr">›</span><span style="color:#CC3D70">A</span></div>
      <span class="heat-arr">→ pior</span>
    </div>
  </div>

  <div class="tbl-box"><div class="tbl-scroll">
  <table>
  <colgroup><col style="width:82px"/><col/><col/><col/><col/><col/><col/><col/><col/><col/><col/><col/><col/><col style="width:3px"/><col style="width:88px"/><col style="width:52px"/><col style="width:46px"/><col style="width:58px"/><col style="width:58px"/></colgroup>
  <thead>
    <tr class="th-g">
      <th class="col-int" rowspan="3">INTERVALO</th>
      <th colspan="12">% Ocupação por Loja (CN)</th>
      <th class="sep-col" rowspan="3"></th>
      <th colspan="5">Total Consolidado</th>
    </tr>
    <tr class="th-ids">
      <th class="col-cn">27990</th><th class="col-cn">65078</th><th class="col-cn">92099</th><th class="col-cn">98499</th><th class="col-cn">113004</th><th class="col-cn">126029</th><th class="col-cn">153546</th><th class="col-cn">157634</th><th class="col-cn">159482</th><th class="col-cn">161427</th><th class="col-cn">161859</th><th class="col-cn">176629</th>
      <th class="col-metric">% Ocp Total</th><th class="col-metric-sm">% Abn</th><th class="col-metric-vol">Volume</th><th class="col-metric-time">TMA</th><th class="col-metric-time">TME</th>
    </tr>
    <tr class="th-avg">
      <th class="col-cn"><span class="dash">—</span></th>
      <th class="col-cn"><div class="avg-cell"><span class="txt-sage">16%</span><div class="bar-wrap-l"><div class="bar oc-sage" style="width:16%"></div></div></div></th>
      <th class="col-cn"><div class="avg-cell"><span class="txt-orange">67%</span><div class="bar-wrap-l"><div class="bar oc-orange" style="width:67%"></div></div></div></th>
      <th class="col-cn"><div class="avg-cell"><span class="txt-orange">67%</span><div class="bar-wrap-l"><div class="bar oc-orange" style="width:67%"></div></div></div></th>
      <th class="col-cn"><div class="avg-cell"><span class="txt-sage">9%</span><div class="bar-wrap-l"><div class="bar oc-sage" style="width:9%"></div></div></div></th>
      <th class="col-cn"><span class="dash">—</span></th>
      <th class="col-cn"><div class="avg-cell"><span class="txt-sage">12%</span><div class="bar-wrap-l"><div class="bar oc-sage" style="width:12%"></div></div></div></th>
      <th class="col-cn"><div class="avg-cell"><span class="txt-sage">32%</span><div class="bar-wrap-l"><div class="bar oc-sage" style="width:32%"></div></div></div></th>
      <th class="col-cn"><span class="dash">—</span></th><th class="col-cn"><span class="dash">—</span></th><th class="col-cn"><span class="dash">—</span></th><th class="col-cn"><span class="dash">—</span></th>
      <th class="col-metric"></th><th class="col-metric-sm"></th><th class="col-metric-vol"></th><th class="col-metric-time"></th><th class="col-metric-time"></th>
    </tr>
  </thead>
  <tbody>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">09:45</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:5%"></div></div><span class="txt-sage">5.0%</span></div></td>
      <td class="col-metric-sm"><span class="dash">—</span></td><td class="col-metric-vol"><span class="dash">—</span></td><td class="col-metric-time"><span class="dash">—</span></td><td class="col-metric-time"><span class="dash">—</span></td>
    </tr>
    <tr class="alt hora-sep">
      <td class="col-int-td"><div class="iv-row"><span class="sep-dot"></span><span class="iv-s">10:00</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:8%"></div></div><span class="txt-sage">8.0%</span></div></td>
      <td class="col-metric-sm"><span class="dash">—</span></td><td class="col-metric-vol"><span class="dash">—</span></td><td class="col-metric-time"><span class="dash">—</span></td><td class="col-metric-time"><span class="dash">—</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">10:15</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:12%"></div></div><span class="txt-sage">12.0%</span></div></td>
      <td class="col-metric-sm"><span class="dash">—</span></td><td class="col-metric-vol"><span class="dash">—</span></td><td class="col-metric-time"><span class="dash">—</span></td><td class="col-metric-time"><span class="dash">—</span></td>
    </tr>
    <tr class="alt">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">10:30</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:27%"></div></div><span class="txt-sage">27%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:67%"></div></div><span class="txt-orange">67%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:19%"></div></div><span class="txt-sage">18.7%</span></div></td>
      <td class="col-metric-sm"><span class="heat-0">0.0%</span></td><td class="col-metric-vol"><span class="heat-1">2</span></td><td class="col-metric-time"><span class="heat-1">12:30</span></td><td class="col-metric-time"><span class="heat-0">00:15</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">10:45</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:93%"></div></div><span class="txt-pink">93%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:67%"></div></div><span class="txt-orange">67%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:25%"></div></div><span class="txt-sage">25.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-0">0.0%</span></td><td class="col-metric-vol"><span class="heat-1">2</span></td><td class="col-metric-time"><span class="heat-2">35:20</span></td><td class="col-metric-time"><span class="heat-5">25:10</span></td>
    </tr>
    <tr class="alt hora-sep">
      <td class="col-int-td"><div class="iv-row"><span class="sep-dot"></span><span class="iv-s">11:00</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:80%"></div></div><span class="txt-orange">80%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:32%"></div></div><span class="txt-sage">32.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-1">0.5%</span></td><td class="col-metric-vol"><span class="heat-0">1</span></td><td class="col-metric-time"><span class="heat-2">28:40</span></td><td class="col-metric-time"><span class="heat-1">03:20</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">11:15</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">112%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:38%"></div></div><span class="txt-sage">38.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-1">1.0%</span></td><td class="col-metric-vol"><span class="heat-1">2</span></td><td class="col-metric-time"><span class="heat-2">32:10</span></td><td class="col-metric-time"><span class="heat-1">04:50</span></td>
    </tr>
    <tr class="alt">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">11:30</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">108%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:13%"></div></div><span class="txt-sage">13%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-amber" style="width:45%"></div></div><span class="txt-amber">45.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-2">1.5%</span></td><td class="col-metric-vol"><span class="heat-1">2</span></td><td class="col-metric-time"><span class="heat-2">40:00</span></td><td class="col-metric-time"><span class="heat-1">06:00</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">11:45</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:80%"></div></div><span class="txt-orange">80%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-amber" style="width:52%"></div></div><span class="txt-amber">52.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-2">2.0%</span></td><td class="col-metric-vol"><span class="heat-2">3</span></td><td class="col-metric-time"><span class="heat-2">38:20</span></td><td class="col-metric-time"><span class="heat-2">07:30</span></td>
    </tr>
    <tr class="alt hora-sep">
      <td class="col-int-td"><div class="iv-row"><span class="sep-dot"></span><span class="iv-s">12:00</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:13%"></div></div><span class="txt-sage">13%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-amber" style="width:58%"></div></div><span class="txt-amber">58.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-0">0.0%</span></td><td class="col-metric-vol"><span class="heat-0">1</span></td><td class="col-metric-time"><span class="heat-5">73:30</span></td><td class="col-metric-time"><span class="heat-1">01:30</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">12:15</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-amber" style="width:53%"></div></div><span class="txt-amber">53%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:65%"></div></div><span class="txt-orange">65.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-1">1.2%</span></td><td class="col-metric-vol"><span class="heat-0">1</span></td><td class="col-metric-time"><span class="heat-3">44:20</span></td><td class="col-metric-time"><span class="heat-1">00:45</span></td>
    </tr>
    <tr class="alt">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">12:30</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:72%"></div></div><span class="txt-orange">72.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-2">2.5%</span></td><td class="col-metric-vol"><span class="heat-2">3</span></td><td class="col-metric-time"><span class="heat-3">50:10</span></td><td class="col-metric-time"><span class="heat-2">08:20</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">12:45</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:33%"></div></div><span class="txt-sage">33%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:78%"></div></div><span class="txt-orange">78.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-3">3.0%</span></td><td class="col-metric-vol"><span class="heat-1">2</span></td><td class="col-metric-time"><span class="heat-3">48:00</span></td><td class="col-metric-time"><span class="heat-2">10:20</span></td>
    </tr>
    <tr class="alt hora-sep">
      <td class="col-int-td"><div class="iv-row"><span class="sep-dot"></span><span class="iv-s">13:00</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-amber" style="width:47%"></div></div><span class="txt-amber">47%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:82%"></div></div><span class="txt-pink">82.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-1">1.2%</span></td><td class="col-metric-vol"><span class="heat-2">3</span></td><td class="col-metric-time"><span class="heat-1">24:00</span></td><td class="col-metric-time"><span class="heat-1">05:00</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">13:15</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:33%"></div></div><span class="txt-sage">33%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:73%"></div></div><span class="txt-orange">73%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-sage" style="width:7%"></div></div><span class="txt-sage">7%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:85%"></div></div><span class="txt-pink">85.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-3">2.8%</span></td><td class="col-metric-vol"><span class="heat-1">2</span></td><td class="col-metric-time"><span class="heat-0">08:00</span></td><td class="col-metric-time"><span class="heat-1">00:30</span></td>
    </tr>
    <tr class="alt">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">13:30</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:87%"></div></div><span class="txt-pink">87%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:93%"></div></div><span class="txt-pink">93%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-lime" style="width:0%"></div></div><span class="txt-lime">0%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:88%"></div></div><span class="txt-pink">88.0%</span></div></td>
      <td class="col-metric-sm"><span class="heat-4">4.5%</span></td><td class="col-metric-vol"><span class="heat-3">4</span></td><td class="col-metric-time"><span class="heat-3">54:00</span></td><td class="col-metric-time"><span class="heat-3">13:40</span></td>
    </tr>
    <tr class="norm">
      <td class="col-int-td"><div class="iv-row"><span class="iv-n">13:45</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:93%"></div></div><span class="txt-pink">93%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:80%"></div></div><span class="txt-orange">80%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:87%"></div></div><span class="txt-pink">87%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:94%"></div></div><span class="txt-pink">94.3%</span></div></td>
      <td class="col-metric-sm"><span class="heat-5">5.5%</span></td><td class="col-metric-vol"><span class="heat-5">7</span></td><td class="col-metric-time"><span class="heat-3">52:30</span></td><td class="col-metric-time"><span class="heat-3">18:00</span></td>
    </tr>
    <tr class="alt hora-sep">
      <td class="col-int-td"><div class="iv-row"><span class="sep-dot"></span><span class="iv-s">14:00</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-orange" style="width:80%"></div></div><span class="txt-orange">80%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:93%"></div></div><span class="txt-pink">93%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:82%"></div></div><span class="txt-pink">82%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-crimson" style="width:100%"></div></div><span class="txt-crimson">100%</span></div></td>
      <td class="col-cn"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:87%"></div></div><span class="txt-pink">87%</span></div></td>
      <td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td><td class="col-cn"><span class="dash">—</span></td>
      <td class="sep-col"></td>
      <td class="col-metric"><div class="bar-row"><div class="bar-wrap"><div class="bar oc-pink" style="width:92%"></div></div><span class="txt-pink">91.8%</span></div></td>
      <td class="col-metric-sm"><span class="heat-3">3.2%</span></td><td class="col-metric-vol"><span class="heat-3">5</span></td><td class="col-metric-time"><span class="heat-3">48:30</span></td><td class="col-metric-time"><span class="heat-2">12:10</span></td>
    </tr>
  </tbody>
  </table>
  </div></div>
</div>
</div>
`;

/* ─── Raw DAX code (o arquivo) ─── */
const DAX_CODE = `Tabela_HTML =
VAR LojasCtx = VALUES('dim_capilaridade'[dloja])

/* ... MatriculasComLogin, MatriculasOrdenadas, Intervalos ... */

VAR NLojas = COUNTROWS(MatriculasOrdenadas)

/* CSS — 6 níveis de ocupação + calor + separador #d9c2ea */
VAR CSS = "
<style>
  .oc-lime{background:#82D400;} .txt-lime{color:#82D400;}
  .oc-sage{background:#B2D682;} .txt-sage{color:#6FAE5F;}
  .oc-amber{background:#FFB84C;} .txt-amber{color:#D98A00;}
  .oc-orange{background:#FF9900;} .txt-orange{color:#CC7A00;}
  .oc-pink{background:#EB3C7D;} .txt-pink{color:#EB3C7D;}
  .oc-crimson{background:#CC3D70;} .txt-crimson{color:#CC3D70;}
  .heat-0{color:#82D400;font-weight:700;} ... .heat-5{color:#CC3D70;}
  th.sep-col,td.sep-col{width:3px;background:#d9c2ea!important;}
  tr.th-g th{background:#78009F;color:#fff;...}
  ...
</style>"

/* Cabeçalho 3 linhas */
VAR Cabecalho = "
<thead>
  <tr class='th-g'>
    <th rowspan='3' class='col-int'>INTERVALO</th>
    <th colspan='" & NLojas & "'>% Ocupação por Loja (CN)</th>
    <th rowspan='3' class='sep-col'></th>
    <th colspan='5'>Total Consolidado</th>
  </tr>
  <tr class='th-ids'>[matrículas] + [labels]</tr>
  <tr class='th-avg'>[média por CN] AVERAGEX(Intervalos,...)</tr>
</thead>"

/* Corpo — lógica de cor 6 níveis */
VAR CorOc = SWITCH(TRUE(),
  Oc = 0, "oc-lime",
  Oc <= 0.40, "oc-sage",
  Oc <= 0.60, "oc-amber",
  Oc <= 0.80, "oc-orange",
  Oc < 1,     "oc-pink",
  "oc-crimson")

/* Separador em cada linha do corpo */
"<td class='sep-col'></td>"

/* ⚠️ apenas no Total quando >= 100% */
VAR TotalLabel = IF(TotalNum >= 1,
  "⚠️ " & FORMAT(TotalNum,"0.0%"),
  FORMAT(TotalNum,"0.0%"))

RETURN CSS & HeaderHTML & "<table>" & Cabecalho & "<tbody>" & Corpo & "</tbody></table>"`;

export function HTMLPreview() {
  const [tab, setTab] = useState<"preview" | "dax">("preview");
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    const fallback = () => {
      const el = document.createElement("textarea");
      el.value = DAX_CODE;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.focus();
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(DAX_CODE).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }).catch(() => fallback());
    } else {
      fallback();
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F5F4F8", display: "flex", flexDirection: "column" }}>

      {/* ── Barra de abas ── */}
      <div style={{
        background: "#fff", borderBottom: "1px solid #ede0f5",
        padding: "8px 16px", display: "flex", alignItems: "center", gap: 8,
      }}>
        <div style={{ width: 4, height: 16, borderRadius: 99, background: "#78009F", flexShrink: 0 }} />
        <span style={{ fontWeight: 800, fontSize: "0.82rem", color: "#380054", marginRight: 12 }}>
          HTML Preview — capacity-report
        </span>
        {([
          { key: "preview", label: "Visualização", icon: <Eye size={13} /> },
          { key: "dax",     label: "Código DAX",   icon: <Code2 size={13} /> },
        ] as { key: "preview" | "dax"; label: string; icon: React.ReactNode }[]).map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            display: "flex", alignItems: "center", gap: 5,
            padding: "4px 12px", borderRadius: 7, border: "none", cursor: "pointer",
            background: tab === t.key ? "#78009F" : "transparent",
            color: tab === t.key ? "#fff" : "#595959",
            fontWeight: 700, fontSize: "0.72rem",
          }}>
            {t.icon}{t.label}
          </button>
        ))}
        {tab === "dax" && (
          <button onClick={handleCopy} style={{
            marginLeft: "auto", display: "flex", alignItems: "center", gap: 5,
            padding: "4px 12px", borderRadius: 7, border: "1px solid #ede0f5",
            background: copied ? "#82D400" : "#fff",
            color: copied ? "#fff" : "#78009F",
            fontWeight: 700, fontSize: "0.72rem", cursor: "pointer",
          }}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copiado!" : "Copiar DAX"}
          </button>
        )}
      </div>

      {/* ── Conteúdo ── */}
      <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
        {tab === "preview" ? (
          <>
            <div style={{
              background: "#fff", border: "1px solid #ede0f5", borderRadius: 8,
              padding: "8px 14px", marginBottom: 12,
              display: "flex", alignItems: "center", gap: 8, fontSize: "0.72rem", color: "#595959",
            }}>
              <Eye size={13} style={{ color: "#78009F", flexShrink: 0 }} />
              <span>
                Prévia estática do HTML gerado pela medida DAX no Power BI — dados de exemplo para validação visual.
              </span>
            </div>
            <div dangerouslySetInnerHTML={{ __html: PREVIEW_HTML }} />
          </>
        ) : (
          <div style={{
            background: "#1e1035", borderRadius: 10,
            padding: "16px 20px", overflow: "auto",
            fontFamily: "monospace", fontSize: "0.72rem", lineHeight: 1.7,
            color: "#c9b8f0", whiteSpace: "pre",
          }}>
            <span style={{ color: "#B675CB" }}>{"// capacity-report.html — medida DAX completa\n\n"}</span>
            {DAX_CODE
              .split("\n")
              .map((line, i) => {
                const isComment = line.trim().startsWith("/*") || line.trim().startsWith("//") || line.trim().startsWith("*");
                const isVar     = line.trim().startsWith("VAR ");
                const isReturn  = line.trim().startsWith("RETURN");
                const color = isComment ? "#6c5f8a"
                            : isVar     ? "#EB3C7D"
                            : isReturn  ? "#FFB84C"
                            : "#c9b8f0";
                return (
                  <div key={i} style={{ color }}>{line}</div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
