import { useState } from "react";
import { TrendingUp, TrendingDown, Minus, HelpCircle, X } from "lucide-react";

/* ── Paleta comum ── */
export const VIVO = {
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

export type DeltaDir = "up-good" | "up-bad" | "neutral";

interface SharedKpiCardProps {
  label: string;
  value: string;
  unit?: string;
  sub?: string;
  meta?: string;          // e.g. "Meta ≤8%"
  accentColor: string;    // top border + value color
  delta?: string;         // e.g. "1.2pp"
  deltaLabel?: string;    // e.g. "vs jan"
  deltaDir?: DeltaDir;    // which direction is good
  info?: string;          // texto do tooltip ao passar o mouse
}

export function SharedKpiCard({
  label, value, unit, sub, meta, accentColor,
  delta, deltaLabel, deltaDir, info,
}: SharedKpiCardProps) {
  const [infoOpen, setInfoOpen] = useState(false);

  const DeltaIcon =
    !delta ? null :
    deltaDir === "neutral" ? Minus :
    deltaDir === "up-good" ? TrendingUp :
    TrendingDown;

  const deltaColor =
    !delta ? VIVO.gray :
    deltaDir === "neutral" ? VIVO.gray :
    deltaDir === "up-good" ? VIVO.lime :
    VIVO.hotPink;

  return (
    <div style={{
      backgroundColor: VIVO.card,
      borderRadius: 10,
      border: `1px solid ${VIVO.border}`,
      borderTop: `3px solid ${accentColor}`,
      padding: "9px 12px",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      position: "relative",
      minWidth: 0,
      boxShadow: "0 1px 6px rgba(102,0,153,.05)",
    }}>
      {/* Row 1: label + info + meta */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{
            fontSize: "0.49rem", fontWeight: 800,
            textTransform: "uppercase" as const, letterSpacing: "0.09em",
            color: VIVO.muted,
          }}>{label}</span>
          {info && (
            <button
              onMouseEnter={() => setInfoOpen(true)}
              onMouseLeave={() => setInfoOpen(false)}
              onClick={() => setInfoOpen(o => !o)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", color: VIVO.gray }}
            >
              <HelpCircle size={11}/>
            </button>
          )}
        </div>
        {meta && (
          <span style={{
            fontSize: "0.52rem", fontWeight: 700, color: VIVO.muted,
            backgroundColor: VIVO.bg, border: `1px solid ${VIVO.border}`,
            padding: "1px 6px", borderRadius: 99, whiteSpace: "nowrap" as const,
          }}>{meta}</span>
        )}
      </div>

      {/* Row 2: value + unit */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
        <span style={{ fontSize: "1.5rem", fontWeight: 900, color: accentColor, lineHeight: 1 }}>
          {value}
        </span>
        {unit && (
          <span style={{ fontSize: "0.7rem", fontWeight: 600, color: VIVO.muted }}>{unit}</span>
        )}
      </div>

      {/* Row 3: sub OR delta */}
      {(delta || sub) && (
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {delta && DeltaIcon && <DeltaIcon size={10} color={deltaColor}/>}
          <span style={{ fontSize: "0.62rem", fontWeight: 700, color: delta ? deltaColor : VIVO.muted }}>
            {delta ? `${delta}${deltaLabel ? " " + deltaLabel : ""}` : sub}
          </span>
        </div>
      )}

      {/* Info tooltip */}
      {infoOpen && info && (
        <div style={{
          position: "absolute", bottom: "calc(100% + 6px)", left: 0,
          backgroundColor: VIVO.text, color: "#fff",
          fontSize: "0.68rem", lineHeight: 1.5,
          padding: "8px 12px", borderRadius: 9,
          boxShadow: "0 6px 20px rgba(0,0,0,.25)",
          maxWidth: 220, zIndex: 200, pointerEvents: "none" as const,
        }}>
          <div style={{ fontWeight: 700, marginBottom: 3, color: VIVO.lavender, fontSize: "0.6rem", textTransform: "uppercase" as const, letterSpacing: "0.07em" }}>{label}</div>
          {info}
          <div style={{
            position: "absolute", bottom: -5, left: 12,
            width: 10, height: 10, backgroundColor: VIVO.text,
            transform: "rotate(45deg)",
          }}/>
        </div>
      )}
    </div>
  );
}
