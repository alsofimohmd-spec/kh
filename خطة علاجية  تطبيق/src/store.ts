import { useSyncExternalStore } from "react";
import type { SkillId } from "./data";

export type Attempt = {
  game: string;
  skill: SkillId;
  correct: number;
  total: number;
  at: number;
};

export type ClassRow = {
  id: string;
  name: string;
  pre: Partial<Record<SkillId, number>>;
  post: Partial<Record<SkillId, number>>;
};

export type AppState = {
  role: "student" | "teacher" | null;
  student: { name: string; avatar: number } | null;
  attempts: Attempt[];
  daysDone: number[];
  rows: ClassRow[];
};

const KEY = "daftar-khata-arabi-v1";

const initial: AppState = {
  role: null,
  student: null,
  attempts: [],
  daysDone: [],
  rows: [],
};

function load(): AppState {
  if (typeof window === "undefined") return initial;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return { ...initial, ...parsed };
  } catch {
    return initial;
  }
}

let state: AppState = load();
const listeners = new Set<() => void>();

function emit() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* التخزين المحلي غير متاح */
  }
  listeners.forEach((l) => l());
}

export function setState(patch: Partial<AppState>) {
  state = { ...state, ...patch };
  emit();
}

export function update(fn: (s: AppState) => AppState) {
  state = fn(state);
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useApp(): AppState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );
}

export function logAttempt(a: Attempt) {
  update((s) => ({ ...s, attempts: [a, ...s.attempts].slice(0, 200) }));
}

export function toggleDay(n: number) {
  update((s) => ({
    ...s,
    daysDone: s.daysDone.includes(n)
      ? s.daysDone.filter((d) => d !== n)
      : [...s.daysDone, n].sort((a, b) => a - b),
  }));
}

export function resetAll() {
  state = { ...initial, rows: state.rows };
  emit();
}

/* أفضل نتيجة لكل مهارة من الألعاب */
export function bestBySkill(attempts: Attempt[]) {
  const map = new Map<SkillId, { correct: number; total: number; at: number }>();
  attempts.forEach((a) => {
    const prev = map.get(a.skill);
    const prevRate = prev ? prev.correct / prev.total : 0;
    const rate = a.correct / a.total;
    if (!prev || rate > prevRate || (rate === prevRate && a.at > prev.at)) {
      map.set(a.skill, { correct: a.correct, total: a.total, at: a.at });
    }
  });
  return map;
}
