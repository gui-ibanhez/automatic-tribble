import { useState } from "react";

type GuideView = "guide" | "guidev6" | "guidev7";

interface GuideNavBarProps {
  current: GuideView;
  onNavigate: (v: GuideView) => void;
}

const GUIDES: {
  key: GuideView;
  icon: string;
  label: string;
  sub: string;
  color: string;
}[] = [
  {
    key:   "guide",
    icon:  "🔍",
    label: "V4 Detalhado",
    sub:   "Intervalos por CN · HTML + DAX",
    color: "#B675CB",
  },
  {
    key:   "guidev6",
    icon:  "⚡",
    label: "V6 Executivo",
    sub:   "Diretores · Escadinha · Ranking",
    color: "#660099",
  },
  {
    key:   "guidev7",
    icon:  "📋",
    label: "V7 Gestão",
    sub:   "Mensal · Forecast · Sem DAX",
    color: "#78009F",
  },
];

export function GuideNavBar({ current, onNavigate }: GuideNavBarProps) {
  const [hovering, setHovering] = useState<GuideView | null>(null);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "stretch",
        gap: 6,
        padding: "12px 0 0",
        flexWrap: "wrap" as const,
      }}
    >
      {/* connector line */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          width: "100%",
          flexWrap: "wrap" as const,
        }}
      >
        <span
          style={{
            fontSize: "0.55rem",
            fontWeight: 700,
            color: "rgba(255,255,255,.3)",
            textTransform: "uppercase" as const,
            letterSpacing: "0.1em",
            flexShrink: 0,
          }}
        >
          Ecossistema&nbsp;·&nbsp;Guias:
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          {GUIDES.map((g, i) => {
            const isActive = g.key === current;
            const isHover  = hovering === g.key && !isActive;

            return (
              <div key={g.key} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 && (
                  <div
                    style={{
                      width: 18,
                      height: 1,
                      backgroundColor: "rgba(255,255,255,.2)",
                      flexShrink: 0,
                    }}
                  />
                )}
                <button
                  onMouseEnter={() => setHovering(g.key)}
                  onMouseLeave={() => setHovering(null)}
                  onClick={() => !isActive && onNavigate(g.key)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 12px",
                    borderRadius: 8,
                    border: `1.5px solid ${
                      isActive
                        ? g.color
                        : isHover
                        ? g.color + "80"
                        : "rgba(255,255,255,.15)"
                    }`,
                    backgroundColor: isActive
                      ? g.color + "30"
                      : isHover
                      ? g.color + "15"
                      : "transparent",
                    cursor: isActive ? "default" : "pointer",
                    transition: "all .15s",
                  }}
                >
                  <span style={{ fontSize: "0.85rem" }}>{g.icon}</span>
                  <div style={{ textAlign: "left" as const }}>
                    <div
                      style={{
                        color: isActive ? "#fff" : "rgba(255,255,255,.6)",
                        fontWeight: isActive ? 800 : 600,
                        fontSize: "0.68rem",
                        lineHeight: 1.2,
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      {g.label}
                      {isActive && (
                        <span
                          style={{
                            fontSize: "0.5rem",
                            fontWeight: 800,
                            backgroundColor: g.color,
                            color: "#fff",
                            padding: "1px 5px",
                            borderRadius: 99,
                          }}
                        >
                          ATUAL
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        color: "rgba(255,255,255,.3)",
                        fontSize: "0.55rem",
                        lineHeight: 1.2,
                        marginTop: 1,
                      }}
                    >
                      {g.sub}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
