import { useState } from "react";
import { HelpCircle } from "lucide-react";
import { VIVO } from "./SharedKpiCard";

interface ChartInfoProps {
  text: string;
  title?: string;
  position?: "left" | "right";
}

export function ChartInfo({ text, title, position = "right" }: ChartInfoProps) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "relative", display: "inline-flex" }}>
      <button
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={() => setOpen(o => !o)}
        style={{
          background: open ? VIVO.bg : "none",
          border: `1px solid ${open ? VIVO.border : "transparent"}`,
          borderRadius: "50%",
          cursor: "pointer",
          padding: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: open ? VIVO.purple : VIVO.gray,
          transition: "all .15s",
        }}
      >
        <HelpCircle size={14}/>
      </button>

      {open && (
        <div style={{
          position: "absolute",
          bottom: "calc(100% + 8px)",
          [position === "right" ? "left" : "right"]: 0,
          backgroundColor: VIVO.text,
          color: "#fff",
          fontSize: "0.72rem",
          lineHeight: 1.6,
          padding: "10px 14px",
          borderRadius: 10,
          boxShadow: "0 8px 24px rgba(0,0,0,.28)",
          maxWidth: 280,
          zIndex: 300,
          pointerEvents: "none" as const,
          whiteSpace: "pre-wrap" as const,
        }}>
          {title && (
            <div style={{
              fontSize: "0.6rem", fontWeight: 800,
              textTransform: "uppercase" as const, letterSpacing: "0.07em",
              color: VIVO.lavender, marginBottom: 5,
            }}>{title}</div>
          )}
          {text}
          {/* arrow */}
          <div style={{
            position: "absolute", bottom: -5,
            [position === "right" ? "left" : "right"]: 8,
            width: 10, height: 10,
            backgroundColor: VIVO.text,
            transform: "rotate(45deg)",
          }}/>
        </div>
      )}
    </div>
  );
}
