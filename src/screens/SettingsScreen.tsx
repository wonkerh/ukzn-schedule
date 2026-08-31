import { MODULES, type ModuleCode } from "../data/modules";
import type { Settings } from "../hooks/useSettings";

export function SettingsScreen({
  settings,
  toggleModule,
  update,
  reset,
}: {
  settings: Settings;
  toggleModule: (c: ModuleCode) => void;
  update: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  reset: () => void;
}) {
  return (
    <div className="screen">
      <p className="page-eyebrow">Preferences</p>
      <h1 className="page-title">Settings</h1>

      <div className="settings-group-label">Modules shown</div>
      <div className="card">
        {(Object.keys(MODULES) as ModuleCode[]).map((c) => {
          const mod = MODULES[c];
          const on = !settings.hiddenModules.includes(c);
          return (
            <div className="settings-row" key={c}>
              <div className="mod-toggle-row">
                <span className="mod-dot" style={{ background: mod.color }} />
                <div>
                  <div className="settings-row-title">{mod.fullCode}</div>
                  <div className="settings-row-sub">{mod.name}</div>
                </div>
              </div>
              <button
                className={`switch${on ? " on" : ""}`}
                onClick={() => toggleModule(c)}
                aria-label={`Toggle ${mod.fullCode}`}
              />
            </div>
          );
        })}
      </div>

      <div className="settings-group-label">Reminders</div>
      <div className="card">
        <div className="settings-row">
          <div>
            <div className="settings-row-title">Notify before class</div>
            <div className="settings-row-sub">Lead time for upcoming class reminders</div>
          </div>
          <div className="stepper">
            <button
              className="stepper-btn"
              onClick={() => update("reminderMinutes", Math.max(0, settings.reminderMinutes - 5))}
            >
              &minus;
            </button>
            <span className="stepper-val">{settings.reminderMinutes} min</span>
            <button
              className="stepper-btn"
              onClick={() => update("reminderMinutes", Math.min(60, settings.reminderMinutes + 5))}
            >
              +
            </button>
          </div>
        </div>
        <div className="settings-row">
          <div>
            <div className="settings-row-title">Compact timetable</div>
            <div className="settings-row-sub">Tighter spacing between class blocks</div>
          </div>
          <button
            className={`switch${settings.compactTimetable ? " on" : ""}`}
            onClick={() => update("compactTimetable", !settings.compactTimetable)}
          />
        </div>
      </div>

      <div className="settings-group-label">Module details</div>
      <div className="card">
        {(Object.keys(MODULES) as ModuleCode[]).map((c, i) => {
          const mod = MODULES[c];
          return (
            <div key={c} style={{ marginTop: i === 0 ? 0 : 18 }}>
              <div className="settings-row-title" style={{ color: mod.color }}>
                {mod.fullCode}
              </div>
              <div className="info-line">
                <span className="info-line-label">Lecturer</span>
                <span className="info-line-val">{mod.lecturer}</span>
              </div>
              <div className="info-line">
                <span className="info-line-label">Email</span>
                <span className="info-line-val">{mod.email}</span>
              </div>
              <div className="info-line">
                <span className="info-line-label">DP requirement</span>
                <span className="info-line-val">{mod.dpRequirement}</span>
              </div>
              <div className="info-line">
                <span className="info-line-label">Text</span>
                <span className="info-line-val">{mod.prescribedText}</span>
              </div>
            </div>
          );
        })}
      </div>

      <button className="reset-btn" onClick={reset}>
        Reset settings to default
      </button>

      <p className="app-footer-note">UKZN &middot; School of Mathematics, Statistics and Computer Science</p>
    </div>
  );
}
