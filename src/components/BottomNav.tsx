import type React from "react";
import { IconGrid, IconTable, IconCalendar, IconSettings } from "./Icons";

export type Tab = "dashboard" | "timetable" | "calendar" | "settings";

const TABS: { id: Tab; label: string; icon: () => React.ReactElement }[] = [
  { id: "dashboard", label: "Dashboard", icon: IconGrid },
  { id: "timetable", label: "Timetable", icon: IconTable },
  { id: "calendar", label: "Calendar", icon: IconCalendar },
  { id: "settings", label: "Settings", icon: IconSettings },
];

export function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-inner">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-btn${active === id ? " active" : ""}`}
            onClick={() => onChange(id)}
            aria-current={active === id ? "page" : undefined}
          >
            <span className="nav-indicator" />
            <Icon />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
