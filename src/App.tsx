import { useState } from "react";
import "./styles.css";
import { BottomNav, type Tab } from "./components/BottomNav";
import { Dashboard } from "./screens/Dashboard";
import { Timetable } from "./screens/Timetable";
import { CalendarTab } from "./screens/CalendarTab";
import { SettingsScreen } from "./screens/SettingsScreen";
import { useSettings } from "./hooks/useSettings";

export default function App() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const { settings, toggleModule, update, reset } = useSettings();

  return (
    <div className="app-shell">
      {tab === "dashboard" && <Dashboard settings={settings} />}
      {tab === "timetable" && <Timetable settings={settings} />}
      {tab === "calendar" && <CalendarTab settings={settings} />}
      {tab === "settings" && (
        <SettingsScreen settings={settings} toggleModule={toggleModule} update={update} reset={reset} />
      )}
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
