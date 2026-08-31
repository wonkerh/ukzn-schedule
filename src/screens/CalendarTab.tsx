import { useMemo, useState } from "react";
import { MODULES, KEY_DATES } from "../data/modules";
import type { Settings } from "../hooks/useSettings";
import { IconChevronLeft, IconChevronRight } from "../components/Icons";
import { isoDate, formatFullDate } from "../lib/time";

const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function buildMonthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

const KIND_LABEL: Record<string, string> = {
  test: "test",
  makeup: "make-up",
  deadline: "notice",
  exam: "exam",
};

export function CalendarTab({ settings }: { settings: Settings }) {
  const today = new Date();
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState(isoDate(today));
  const hidden = settings.hiddenModules;

  const datesByDay = useMemo(() => {
    const map: Record<string, typeof KEY_DATES> = {};
    for (const k of KEY_DATES) {
      if (hidden.includes(k.module)) continue;
      (map[k.date] ||= []).push(k);
    }
    return map;
  }, [hidden]);

  const cells = useMemo(() => buildMonthGrid(cursor.getFullYear(), cursor.getMonth()), [cursor]);

  function shiftMonth(delta: number) {
    setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + delta, 1));
  }

  const selectedItems = datesByDay[selected] || [];
  const todayIso = isoDate(today);

  return (
    <div className="screen">
      <p className="page-eyebrow">Key dates</p>
      <h1 className="page-title">Calendar</h1>

      <div className="cal-month-nav">
        <button className="cal-nav-btn" onClick={() => shiftMonth(-1)} aria-label="Previous month">
          <IconChevronLeft />
        </button>
        <span className="cal-month-label">
          {cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
        </span>
        <button className="cal-nav-btn" onClick={() => shiftMonth(1)} aria-label="Next month">
          <IconChevronRight />
        </button>
      </div>

      <div className="cal-grid">
        {DOW.map((d) => (
          <div className="cal-dow" key={d}>
            {d}
          </div>
        ))}
        {cells.map((date, i) => {
          if (!date) return <div key={i} />;
          const iso = isoDate(date);
          const items = datesByDay[iso] || [];
          const isToday = iso === todayIso;
          const isSelected = iso === selected;
          return (
            <button
              key={i}
              className={`cal-cell${isToday ? " today" : ""}${isSelected ? " selected" : ""}`}
              onClick={() => setSelected(iso)}
            >
              {date.getDate()}
              {items.length > 0 && (
                <span className="cal-dots">
                  {items.slice(0, 3).map((it) => (
                    <span key={it.id} className="cal-dot" style={{ background: MODULES[it.module].color }} />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="cal-agenda-title">{formatFullDate(selected)}</p>
      <div className="card">
        {selectedItems.length === 0 && <p className="empty-note">Nothing on the calendar this day.</p>}
        {selectedItems.map((it) => {
          const mod = MODULES[it.module];
          return (
            <div className="agenda-item" key={it.id}>
              <span
                className="agenda-kind"
                style={{ background: `${mod.color}22`, color: mod.color }}
              >
                {KIND_LABEL[it.kind]}
              </span>
              <div>
                <p className="agenda-body-title">
                  {mod.code} &middot; {it.title}
                </p>
                <p className="agenda-body-sub">
                  {mod.name}
                  {it.time ? ` · ${it.time}` : ""}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
