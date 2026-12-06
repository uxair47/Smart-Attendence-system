"use client";

import { useSyncExternalStore } from "react";
import { parseSimulation, SIMULATION_KEY, type SimulatedSession } from "./attendance-simulation";

const eventName = "dyd-attendance-simulation-change";
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(eventName, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(eventName, callback); };
}
function snapshot() { return window.localStorage.getItem(SIMULATION_KEY) ?? ""; }
function serverSnapshot() { return ""; }
export function useAttendanceSimulation() {
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  return parseSimulation(raw);
}
export function saveAttendanceSimulation(session: SimulatedSession | null) {
  if (session) window.localStorage.setItem(SIMULATION_KEY, JSON.stringify(session));
  else window.localStorage.removeItem(SIMULATION_KEY);
  window.dispatchEvent(new Event(eventName));
}
