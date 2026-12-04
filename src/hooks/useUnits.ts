import { useSyncExternalStore } from "react";
import type { TempUnit, Units, WindUnit } from "../types";

const STORAGE_KEY = "units_my_weather";
const DEFAULT_UNITS: Units = { temp: "c", wind: "kmh" };

function readUnits(): Units {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_UNITS;
    const parsed = JSON.parse(raw) as Partial<Units>;
    return {
      temp: parsed.temp === "f" ? "f" : "c",
      wind: parsed.wind === "ms" ? "ms" : "kmh",
    };
  } catch {
    return DEFAULT_UNITS;
  }
}

let current: Units = readUnits();
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Units {
  return current;
}

function updateUnits(next: Units): void {
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (error) {
    console.error("Помилка збереження одиниць:", error);
  }
  listeners.forEach((listener) => listener());
}

export function useUnits() {
  const units = useSyncExternalStore(subscribe, getSnapshot);
  return {
    temp: units.temp,
    wind: units.wind,
    setTemp: (temp: TempUnit) => updateUnits({ ...current, temp }),
    setWind: (wind: WindUnit) => updateUnits({ ...current, wind }),
  };
}
