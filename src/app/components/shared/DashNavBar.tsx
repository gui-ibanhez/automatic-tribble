import { VIVO } from "./SharedKpiCard";

type DashView = "dashboardv4" | "dashboardv6" | "dashboardv7";

interface DashNavBarProps {
  current: DashView;
  onNavigate: (v: DashView) => void;
  theme?: "light" | "dark";
}

const VIEWS: { key: DashView; label: string; icon: string; desc: string }[] = [
  { key: "dashboardv6", label: "V6 Executivo",     icon: "⚡", desc: "Visão em tempo real para diretores" },
  { key: "dashboardv7", label: "V7 Gestão",         icon: "📋", desc: "Gestão mensal + Forecast 2 meses"  },
  { key: "dashboardv4", label: "V4 Detalhado",      icon: "🔍", desc: "Tabela de intervalos por loja (CN)" },
];

export function DashNavBar({ current, onNavigate, theme = "light" }: DashNavBarProps) {
  const isDark = theme === "dark";

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
    }}>
      <span style={{
        fontSize: "0.52rem", fontWeight: 700,
        color: isDark ? "rgba(255,255,255,.4)" : VIVO.muted,
        textTransform: "uppercase" as const,
        letterSpacing: "0.07em",
        marginRight: 2,
      }}>Visões:</span>

      {VIEWS.map(v => {
        const isActive = v.key === current;
        return (
          <button
            key={v.key}
            title={v.desc}
            onClick={() => !isActive && onNavigate(v.key)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              padding: "3px 10px",
              borderRadius: 99,
              border: `1.5px solid ${isActive
                ? (isDark ? "#fff" : VIVO.purple)
                : (isDark ? "rgba(255,255,255,.2)" : VIVO.border)}`,
              backgroundColor: isActive
                ? (isDark ? "rgba(255,255,255,.15)" : VIVO.purple)
                : "transparent",
              color: isActive
                ? (isDark ? "#fff" : "#fff")
                : (isDark ? "rgba(255,255,255,.5)" : VIVO.muted),
              fontSize: "0.65rem",
              fontWeight: isActive ? 800 : 600,
              cursor: isActive ? "default" : "pointer",
              transition: "all .15s",
              whiteSpace: "nowrap" as const,
            }}
          >
            <span>{v.icon}</span>
            <span>{v.label}</span>
            {isActive && (
              <span style={{
                fontSize: "0.5rem",
                backgroundColor: isDark ? "rgba(255,255,255,.25)" : "rgba(255,255,255,.3)",
                padding: "1px 5px",
                borderRadius: 99,
              }}>★</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
