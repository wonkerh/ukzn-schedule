import { useEffect, useState } from "react";
import type { ModuleCode } from "../data/modules";

export interface Settings {
  hiddenModules: ModuleCode[];
  reminderMinutes: number;
  compactTimetable: boolean;
  weekStartsMonday: boolean;
}

const DEFAULT_SETTINGS: Settings = {
  hiddenModules: [],
  reminderMinutes: 15,
  compactTimetable: false,
  weekStartsMonday: true,
};

const STORAGE_KEY = "ukzn-schedule-settings-v1";

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  function toggleModule(code: ModuleCode) {
    setSettings((s) => ({
      ...s,
      hiddenModules: s.hiddenModules.includes(code)
        ? s.hiddenModules.filter((c) => c !== code)
        : [...s.hiddenModules, code],
    }));
  }

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((s) => ({ ...s, [key]: value }));
  }

  function reset() {
    setSettings(DEFAULT_SETTINGS);
  }

  return { settings, toggleModule, update, reset };
}
