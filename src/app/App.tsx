import { useState } from "react";
import { Dashboard }       from "./components/Dashboard";
import { DashboardV2 }     from "./components/DashboardV2";
import { DashboardV3 }     from "./components/DashboardV3";
import { DashboardV4 }     from "./components/DashboardV4";
import { DashboardV5 }     from "./components/DashboardV5";
import { DashboardV6 }     from "./components/DashboardV6";
import { DashboardV7 }     from "./components/DashboardV7";
import { PowerBIGuide }    from "./components/PowerBIGuide";
import { PowerBIGuideV5 }  from "./components/PowerBIGuideV5";
import { PowerBIGuideV6 }  from "./components/PowerBIGuideV6";
import { PowerBIGuideV7 }  from "./components/PowerBIGuideV7";
import { CodeReview }      from "./components/CodeReview";
import { FinalCode }       from "./components/FinalCode";
import { PaletteEditor }   from "./components/PaletteEditor";
import { HTMLPreview }     from "./components/HTMLPreview";
import { BarChart2, BookOpen, FileCode2, Code2, Palette, LayoutDashboard, MonitorDot, Sun, FileCode, Layers, Map, Zap, BookMarked, CalendarDays, FlaskConical } from "lucide-react";

const C = { deepPurple: "#6B1FA2", midnight: "#1E0A40" };

type View = "final" | "palette" | "review" | "dashboard" | "dashboardv2" | "dashboardv3" | "dashboardv4" | "dashboardv5" | "dashboardv6" | "dashboardv7" | "guide" | "guidev5" | "guidev6" | "guidev7" | "htmlpreview";

export default function App() {
  const [view, setView] = useState<View>("dashboardv7");

  const nav = (v: string) => setView(v as View);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#080318" }}>
      <div className="flex gap-1 px-4 py-2 flex-wrap" style={{ backgroundColor: C.midnight, borderBottom: "1px solid #3a1a5e" }}>
        {([
          { key: "palette",      label: "Paleta",          icon: <Palette size={13}/>         },
          { key: "final",        label: "Código",          icon: <Code2 size={13}/>           },
          { key: "review",       label: "Análise",         icon: <FileCode2 size={13}/>       },
          { key: "dashboard",    label: "v1",              icon: <BarChart2 size={13}/>       },
          { key: "dashboardv2",  label: "v2",              icon: <LayoutDashboard size={13}/> },
          { key: "dashboardv3",  label: "v3 dark",         icon: <MonitorDot size={13}/>      },
          { key: "dashboardv4",  label: "v4 ✦",            icon: <Sun size={13}/>             },
          { key: "dashboardv5",  label: "v5 Exec.",        icon: <Layers size={13}/>          },
          { key: "dashboardv6",  label: "v6 Diretores",    icon: <Zap size={13}/>             },
          { key: "dashboardv7",  label: "v7 Gestão ★",     icon: <CalendarDays size={13}/>    },
          { key: "htmlpreview",  label: "HTML Preview",     icon: <FileCode size={13}/>        },
          { key: "guide",        label: "Guia PBI v4",     icon: <BookOpen size={13}/>        },
          { key: "guidev5",      label: "Guia PBI v5",     icon: <Map size={13}/>             },
          { key: "guidev6",      label: "Guia PBI v6",     icon: <BookMarked size={13}/>      },
          { key: "guidev7",      label: "Guia PBI v7 ★",   icon: <FlaskConical size={13}/>    },
        ] as { key: View; label: string; icon: React.ReactNode }[]).map((t) => (
          <button
            key={t.key}
            onClick={() => setView(t.key)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all"
            style={{
              backgroundColor: view === t.key
                ? t.key === "guidev7"     ? "#78009F"
                : t.key === "dashboardv7" ? "#660099"
                : t.key === "dashboardv6" ? "#380054"
                : t.key === "guidev6"     ? "#660099"
                : t.key === "guidev5"     ? "#CC3D70"
                : t.key === "dashboardv5" ? "#CC3D70"
                : t.key === "dashboardv4" ? "#B675CB"
                : t.key === "dashboardv3" ? "#660099"
                : t.key === "dashboardv2" ? "#78009F"
                : C.deepPurple
                : "transparent",
              color: view === t.key ? "#fff" : "#666",
              fontWeight: 700, fontSize: "0.75rem",
            }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1">
        {view === "palette"     && <PaletteEditor />}
        {view === "final"       && <FinalCode />}
        {view === "review"      && <CodeReview />}
        {view === "dashboard"   && <Dashboard />}
        {view === "dashboardv2" && <DashboardV2 />}
        {view === "dashboardv3" && <DashboardV3 />}
        {view === "dashboardv4" && <DashboardV4 onNavigate={nav}/>}
        {view === "dashboardv5" && <DashboardV5 />}
        {view === "dashboardv6" && <DashboardV6 onNavigate={nav}/>}
        {view === "dashboardv7" && <DashboardV7 onNavigate={nav}/>}
        {view === "guide"       && <PowerBIGuide  onNavigate={nav}/>}
        {view === "guidev5"     && <PowerBIGuideV5 />}
        {view === "guidev6"     && <PowerBIGuideV6 onNavigate={nav}/>}
        {view === "guidev7"     && <PowerBIGuideV7 onNavigate={nav}/>}
        {view === "htmlpreview" && <HTMLPreview />}
      </div>
    </div>
  );
}