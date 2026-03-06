import { useState } from "react";
import { Download, Check, Copy } from "lucide-react";
import { copyToClipboard } from "../../utils/copyToClipboard";

/* ── Tema Vivo oficial para Power BI Desktop ── */
const VIVO_THEME = {
  name: "Vivo Oficial",
  dataColors: [
    "#660099",
    "#B675CB",
    "#EB3C7D",
    "#FF9900",
    "#FFB84C",
    "#82D400",
    "#78009F",
    "#CC3D70",
    "#B2D682",
    "#380054"
  ],
  good:       "#82D400",
  neutral:    "#FFB84C",
  bad:        "#EB3C7D",
  maximum:    "#82D400",
  center:     "#FFB84C",
  minimum:    "#CC3D70",
  null_:      "#A6A6A6",
  background: "#F5F4F8",
  foreground: "#660099",
  tableAccent:"#660099",
  visualStyles: {
    "*": {
      "*": {
        fontFamily:  [{ value: "Segoe UI" }],
        fontSize:    [{ value: 11 }],
        background:  [{ color: { solid: { color: "#FFFFFF" } } }],
        border:      [{ show: false }],
        dropShadow:  [{ show: false }],
      }
    },
    page: {
      "*": {
        background:  [{ color: { solid: { color: "#F5F4F8" } }, transparency: 0 }],
        outspace:    [{ color: { solid: { color: "#F5F4F8" } } }]
      }
    },
    card: {
      "*": {
        background:       [{ color: { solid: { color: "#FFFFFF" } } }],
        outline:          [{ show: true, lineColor: { solid: { color: "#EBE6F4" } }, weight: 1 }],
        labels:           [{ color: { solid: { color: "#660099" } }, fontSize: 28, fontFamily: "Segoe UI", bold: true }],
        categoryLabels:   [{ color: { solid: { color: "#7A6B8A" } }, fontSize: 9, fontFamily: "Segoe UI", bold: true }],
      }
    },
    slicer: {
      "*": {
        background: [{ color: { solid: { color: "#FFFFFF" } } }],
        header: [{
          fontColor:       { solid: { color: "#7A6B8A" } },
          background:      { solid: { color: "#FFFFFF" } },
          outline:         "None",
          textSize:        9,
          fontFamily:      "Segoe UI",
        }],
        items: [{
          fontColor:       { solid: { color: "#595959" } },
          background:      { solid: { color: "#FFFFFF" } },
          selectedColor:   { solid: { color: "#FFFFFF" } },
          selectedBackground: { solid: { color: "#660099" } },
          outline:         "None",
          textSize:        10,
          fontFamily:      "Segoe UI",
        }]
      }
    },
    columnChart: {
      "*": {
        categoryAxis: [{ gridlineColor: { solid: { color: "#EBE6F4" } }, gridlines: true }],
        valueAxis:    [{ gridlineColor: { solid: { color: "#EBE6F4" } }, gridlines: true }],
        legend:       [{ position: "Bottom" }]
      }
    },
    lineChart: {
      "*": {
        categoryAxis: [{ gridlineColor: { solid: { color: "#EBE6F4" } }, gridlines: true }],
        valueAxis:    [{ gridlineColor: { solid: { color: "#EBE6F4" } }, gridlines: true }],
        legend:       [{ position: "Bottom" }]
      }
    }
  }
};

/* stringify com chave "null" (não palavra reservada) */
function buildJSON(): string {
  const obj: Record<string, unknown> = { ...VIVO_THEME };
  // rename null_ → null  
  delete (obj as any).null_;
  const full: Record<string, unknown> = {
    name:          obj.name,
    dataColors:    obj.dataColors,
    good:          obj.good,
    neutral:       obj.neutral,
    bad:           obj.bad,
    maximum:       obj.maximum,
    center:        obj.center,
    minimum:       obj.minimum,
    null:          "#A6A6A6",
    background:    obj.background,
    foreground:    obj.foreground,
    tableAccent:   obj.tableAccent,
    visualStyles:  obj.visualStyles,
  };
  return JSON.stringify(full, null, 2);
}

const THEME_JSON = buildJSON();

/* paleta para preview */
const PALETTE = [
  { hex: "#660099", name: "Deep Purple",   role: "Primária"   },
  { hex: "#B675CB", name: "Lavender",      role: "Secundária" },
  { hex: "#380054", name: "Eggplant",      role: "Dark"       },
  { hex: "#78009F", name: "Purple Chart",  role: "Gráficos"   },
  { hex: "#EB3C7D", name: "Hot Pink",      role: "Alerta"     },
  { hex: "#CC3D70", name: "Crimson",       role: "Crítico"    },
  { hex: "#FF9900", name: "Orange",        role: "Atenção"    },
  { hex: "#FFB84C", name: "Amber",         role: "Moderado"   },
  { hex: "#B2D682", name: "Sage Green",    role: "Bom"        },
  { hex: "#82D400", name: "Lime Green",    role: "Ótimo"      },
];

const C = {
  purple:   "#660099",
  lavender: "#B675CB",
  lime:     "#82D400",
  amber:    "#FFB84C",
  border:   "rgba(255,255,255,.12)",
};

export function VivoThemeDownload() {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  function handleDownload() {
    const blob = new Blob([THEME_JSON], { type: "application/json" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = "Vivo_Oficial_PBI_Theme.json";
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  }

  function handleCopy() {
    copyToClipboard(THEME_JSON);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      style={{
        borderRadius: 16,
        overflow: "hidden",
        border: `1px solid ${C.purple}50`,
        backgroundColor: "#ffffff07",
      }}
    >
      {/* header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 18px",
          backgroundColor: C.purple + "20",
          borderBottom: C.border,
          flexWrap: "wrap" as const,
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${C.purple}, ${C.lavender})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.1rem",
            }}
          >
            🎨
          </div>
          <div>
            <p style={{ margin: 0, color: "#fff", fontWeight: 800, fontSize: "0.88rem" }}>
              Tema Vivo Oficial · Power BI
            </p>
            <p style={{ margin: 0, color: "rgba(255,255,255,.45)", fontSize: "0.65rem" }}>
              Arquivo <code style={{ color: C.lavender }}>.json</code> pronto para importar em{" "}
              <strong>Exibir → Temas → Procurar temas</strong>
            </p>
          </div>
        </div>

        {/* action buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={handleCopy}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 14px",
              borderRadius: 8,
              border: `1px solid ${copied ? C.lime : "rgba(255,255,255,.2)"}`,
              backgroundColor: copied ? C.lime + "22" : "rgba(255,255,255,.08)",
              color: copied ? C.lime : "rgba(255,255,255,.7)",
              fontSize: "0.72rem",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all .15s",
            }}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Copiado!" : "Copiar JSON"}
          </button>

          <button
            onClick={handleDownload}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 16px",
              borderRadius: 8,
              border: `1px solid ${downloaded ? C.lime : C.purple}`,
              backgroundColor: downloaded ? C.lime + "22" : C.purple,
              color: downloaded ? C.lime : "#fff",
              fontSize: "0.72rem",
              fontWeight: 800,
              cursor: "pointer",
              transition: "all .15s",
            }}
          >
            {downloaded ? <Check size={13} /> : <Download size={13} />}
            {downloaded ? "Baixado!" : "Baixar .json"}
          </button>
        </div>
      </div>

      {/* palette grid */}
      <div style={{ padding: "16px 18px" }}>
        <p
          style={{
            color: "rgba(255,255,255,.35)",
            fontSize: "0.6rem",
            fontWeight: 800,
            textTransform: "uppercase" as const,
            letterSpacing: "0.1em",
            marginBottom: 10,
          }}
        >
          Paleta de dados (10 cores · ordem de uso nos gráficos)
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 8,
          }}
        >
          {PALETTE.map((p, i) => (
            <div
              key={p.hex}
              style={{
                borderRadius: 10,
                overflow: "hidden",
                border: `1px solid rgba(255,255,255,.1)`,
              }}
            >
              <div
                style={{
                  height: 44,
                  backgroundColor: p.hex,
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "4px 7px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.52rem",
                    fontWeight: 900,
                    color: "rgba(255,255,255,.6)",
                    letterSpacing: "0.04em",
                  }}
                >
                  #{i + 1}
                </span>
              </div>
              <div
                style={{
                  padding: "6px 8px",
                  backgroundColor: "rgba(255,255,255,.05)",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: "0.6rem",
                    lineHeight: 1.2,
                  }}
                >
                  {p.name}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: p.hex,
                    fontFamily: "monospace",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    lineHeight: 1.5,
                  }}
                >
                  {p.hex}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: "rgba(255,255,255,.3)",
                    fontSize: "0.55rem",
                    lineHeight: 1.2,
                  }}
                >
                  {p.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* how to install */}
        <div
          style={{
            marginTop: 14,
            padding: "12px 14px",
            borderRadius: 10,
            backgroundColor: C.amber + "12",
            border: `1px solid ${C.amber}35`,
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          <span style={{ fontSize: "1rem", flexShrink: 0 }}>📥</span>
          <div style={{ color: "rgba(255,255,255,.7)", fontSize: "0.75rem", lineHeight: 1.65 }}>
            <strong style={{ color: C.amber }}>Como instalar:</strong>{" "}
            No Power BI Desktop →{" "}
            <strong>Exibir</strong> →{" "}
            <strong>Temas</strong> →{" "}
            <strong>Procurar temas</strong> → selecione{" "}
            <code style={{ color: C.lavender, fontFamily: "monospace" }}>
              Vivo_Oficial_PBI_Theme.json
            </code>
            . O tema se aplica a toda a página automaticamente — cores de dados, fundo dos visuais e paleta KPI incluídos.
          </div>
        </div>

        {/* semantic colors */}
        <div style={{ marginTop: 12 }}>
          <p
            style={{
              color: "rgba(255,255,255,.35)",
              fontSize: "0.6rem",
              fontWeight: 800,
              textTransform: "uppercase" as const,
              letterSpacing: "0.1em",
              marginBottom: 8,
            }}
          >
            Cores semânticas (KPI condicional)
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
            {[
              { label: "Bom / Meta atingida",   hex: "#82D400" },
              { label: "Neutro / Moderado",      hex: "#FFB84C" },
              { label: "Ruim / Fora da meta",    hex: "#EB3C7D" },
              { label: "Máximo",                 hex: "#82D400" },
              { label: "Centro",                 hex: "#FFB84C" },
              { label: "Mínimo / Crítico",       hex: "#CC3D70" },
            ].map(s => (
              <div
                key={s.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "5px 10px",
                  borderRadius: 7,
                  backgroundColor: "rgba(255,255,255,.05)",
                  border: "1px solid rgba(255,255,255,.1)",
                }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 3,
                    backgroundColor: s.hex,
                    flexShrink: 0,
                  }}
                />
                <span style={{ color: "rgba(255,255,255,.6)", fontSize: "0.65rem" }}>
                  {s.label}
                </span>
                <span
                  style={{
                    color: s.hex,
                    fontFamily: "monospace",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                  }}
                >
                  {s.hex}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
