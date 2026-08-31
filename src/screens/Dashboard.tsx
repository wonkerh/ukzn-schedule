import { useEffect, useMemo, useState } from "react";
import { MODULES, TIMETABLE, KEY_DATES, DAY_NAMES, type ClassSlot } from "../data/modules";
import type { Settings } from "../hooks/useSettings";
import { toMinutes, daysUntil, formatDayLabel } from "../lib/time";

// Live hook - updates every SECOND for real-time feel
function useNow() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

// Enhanced finder with more details
function findNext(now: Date, hidden: string[]) {
  const jsDay = now.getDay();
  const curMin = now.getHours() * 60 + now.getMinutes();
  const visible = TIMETABLE.filter((s) => !hidden.includes(s.module));

  for (let offset = 0; offset < 8; offset++) {
    const day = ((jsDay + offset - 1 + 7) % 7) + 1;
    if (day > 5) continue;
    const slots = visible
      .filter((s) => s.day === day)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
    for (const slot of slots) {
      if (offset === 0 && toMinutes(slot.end) <= curMin) continue;
      const startMin = toMinutes(slot.start);
      const endMin = toMinutes(slot.end);
      const isLive = offset === 0 && startMin <= curMin && curMin < endMin;
      
      let timeRemaining = 0;
      if (isLive) {
        timeRemaining = endMin - curMin;
      } else if (offset === 0) {
        timeRemaining = startMin - curMin;
      }
      
      return { 
        slot, 
        offset, 
        isLive,
        timeRemaining,
        progress: isLive ? (curMin - startMin) / (endMin - startMin) : 0
      };
    }
  }
  return null;
}

export function Dashboard({ settings }: { settings: Settings }) {
  const now = useNow();
  const hidden = settings.hiddenModules;

  const next = useMemo(() => findNext(now, hidden), [now, hidden]);

  const todayJs = now.getDay();
  const todayIdx = todayJs === 0 ? 6 : todayJs;
  const todaySlots = useMemo(
    () =>
      TIMETABLE.filter((s) => s.day === todayIdx && !hidden.includes(s.module)).sort(
        (a, b) => toMinutes(a.start) - toMinutes(b.start)
      ),
    [todayIdx, hidden]
  );

  const upcoming = useMemo(
    () =>
      KEY_DATES.filter((k) => !hidden.includes(k.module) && daysUntil(k.date) >= 0)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 3),
    [hidden]
  );

  const curMin = now.getHours() * 60 + now.getMinutes();

  return (
    <div className="screen">
      {/* Live clock in header */}
      <div className="dashboard-header">
        <div>
          <p className="page-eyebrow">
            {now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="page-title">Semester dashboard</h1>
        </div>
        <div className="live-clock">
          <span className="live-dot" />
          {now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </div>
      </div>

      {next ? (
        <NextClassHero item={next} />
      ) : (
        <div className="hero-next" style={{ background: "var(--surface)" }}>
          <p className="hero-next-label">🎉 Nothing scheduled</p>
          <p className="hero-next-title">You're clear this week</p>
        </div>
      )}

      <div className="section-label">
        <span>Today &middot; {DAY_NAMES[todayIdx] || "Weekend"}</span>
        <span className="section-badge">{todaySlots.length} classes</span>
      </div>
      <div className="card">
        {todaySlots.length === 0 && <p className="empty-note">No classes today. Enjoy! 🎉</p>}
        {todaySlots.map((s) => {
          const mod = MODULES[s.module];
          const startMin = toMinutes(s.start);
          const endMin = toMinutes(s.end);
          const done = endMin <= curMin;
          const isLive = startMin <= curMin && curMin < endMin;
          const progress = isLive ? (curMin - startMin) / (endMin - startMin) : 0;
          
          return (
            <div className="today-row" key={s.id} style={{ opacity: done ? 0.45 : 1 }}>
              <span className="today-row-time">
                {s.start}
                {isLive && <span className="live-indicator"> ● Live</span>}
              </span>
              <span className="today-row-bar" style={{ background: mod.color }} />
              <div className="today-row-body">
                <p className="today-row-title">
                  {s.type} &middot; {mod.code}
                </p>
                <p className="today-row-sub">{s.venue}</p>
                {isLive && (
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${Math.min(progress * 100, 100)}%`, background: mod.color }}
                    />
                  </div>
                )}
                {!done && !isLive && startMin > curMin && (
                  <p className="today-row-countdown">
                    Starts in {formatTimeRemaining(startMin - curMin)}
                  </p>
                )}
                {isLive && (
                  <p className="today-row-countdown live">
                    {formatTimeRemaining(endMin - curMin)} remaining
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="section-label">
        <span>Modules</span>
        <span className="section-badge">{(Object.keys(MODULES) as (keyof typeof MODULES)[]).filter(c => !hidden.includes(c)).length} active</span>
      </div>
      <div className="mod-grid">
        {(Object.keys(MODULES) as (keyof typeof MODULES)[])
          .filter((c) => !hidden.includes(c))
          .map((c) => {
            const mod = MODULES[c];
            return (
              <div
                key={c}
                className="mod-card"
                style={{ background: `${mod.color}14`, borderColor: `${mod.color}33` }}
              >
                <div className="mod-card-code" style={{ color: mod.color }}>
                  {mod.fullCode}
                </div>
                <div className="mod-card-name">{mod.name}</div>
              </div>
            );
          })}
      </div>

      {upcoming.length > 0 && (
        <>
          <div className="section-label">
            <span>Coming up</span>
            <span className="section-badge">{upcoming.length} events</span>
          </div>
          <div className="card">
            {upcoming.map((k) => {
              const mod = MODULES[k.module];
              const d = daysUntil(k.date);
              return (
                <div className="today-row" key={k.id}>
                  <span className="today-row-bar" style={{ background: mod.color }} />
                  <div className="today-row-body">
                    <p className="today-row-title">
                      {mod.code} &middot; {k.title}
                    </p>
                    <p className="today-row-sub">
                      {formatDayLabel(k.date)} &middot; {d === 0 ? "🔴 today" : d === 1 ? "🟡 tomorrow" : `in ${d} days`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// Enhanced NextClassHero with live countdown
function NextClassHero({ item }: { item: { slot: ClassSlot; offset: number; isLive: boolean; timeRemaining: number; progress: number } }) {
  const { slot, offset, isLive, timeRemaining, progress } = item;
  const mod = MODULES[slot.module];
  
  const label = isLive ? "🔴 Happening now" : offset === 0 ? "⏰ Next up, today" : `📅 Next up, ${DAY_NAMES[slot.day]}`;
  
  const timeStr = formatTimeRemaining(timeRemaining);
  const displayText = isLive ? `${timeStr} remaining` : `Starts in ${timeStr}`;

  return (
    <div className="hero-next" style={{ background: `${mod.color}18`, borderColor: `${mod.color}40` }}>
      <p className="hero-next-label" style={{ color: mod.color }}>
        {label}
      </p>
      <p className="hero-next-title">
        {mod.code} &middot; {slot.type}
      </p>
      <p className="hero-next-meta">
        {mod.name} &middot; {slot.venue}
      </p>
      <p className="hero-next-time">
        {slot.start}&ndash;{slot.end}
      </p>
      
      {/* Countdown Timer */}
      <div className="hero-countdown">
        <span className="countdown-number">{displayText}</span>
      </div>
      
      {/* Progress bar for live classes */}
      {isLive && (
        <div className="hero-progress">
          <div 
            className="hero-progress-fill" 
            style={{ width: `${Math.min(progress * 100, 100)}%`, background: mod.color }}
          />
        </div>
      )}
    </div>
  );
}

// Helper to format time remaining
function formatTimeRemaining(minutes: number): string {
  if (minutes <= 0) return "now";
  const hours = Math.floor(minutes / 60);
  const mins = Math.ceil(minutes % 60);
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}