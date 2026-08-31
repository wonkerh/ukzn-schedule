import { useState } from "react";
import { MODULES, TIMETABLE, DAY_NAMES, DAY_SHORT } from "../data/modules";
import type { Settings } from "../hooks/useSettings";
import { toMinutes } from "../lib/time";

function currentDayIndex(): number {
  const d = new Date().getDay();
  return d >= 1 && d <= 5 ? d : 1;
}

export function Timetable({ settings }: { settings: Settings }) {
  const [day, setDay] = useState(currentDayIndex());
  const hidden = settings.hiddenModules;

  const slots = TIMETABLE.filter((s) => s.day === day && !hidden.includes(s.module)).sort(
    (a, b) => toMinutes(a.start) - toMinutes(b.start)
  );

  return (
    <div className="screen">
      <p className="page-eyebrow">Semester 2 &middot; 2026</p>
      <h1 className="page-title">Timetable</h1>

      <div className="tt-day-tabs">
        {[1, 2, 3, 4, 5].map((d) => (
          <button
            key={d}
            className={`tt-day-tab${d === day ? " active" : ""}`}
            onClick={() => setDay(d)}
          >
            {DAY_SHORT[d]}
          </button>
        ))}
      </div>

      {slots.length === 0 ? (
        <div className="tt-empty">No classes on {DAY_NAMES[day]}.</div>
      ) : (
        slots.map((s) => {
          const mod = MODULES[s.module];
          return (
            <div className="tt-slot" key={s.id}>
              <div className="tt-slot-time">{s.start}</div>
              <div className="tt-slot-card" style={{ borderLeftColor: mod.color }}>
                <div className="tt-slot-top">
                  <div>
                    <div className="tt-slot-type">{s.type}</div>
                    <div className="tt-slot-code" style={{ color: mod.color }}>
                      {mod.fullCode} &middot; {mod.name}
                    </div>
                  </div>
                  <span className="mod-chip" style={{ background: `${mod.color}1f`, color: mod.color }}>
                    {s.start}&ndash;{s.end}
                  </span>
                </div>
                <div className="tt-slot-venue">
                  {s.venue}
                  {s.note ? ` · ${s.note}` : ""}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
