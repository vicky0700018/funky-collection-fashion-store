import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { initialData } from "./data";
import type { StoreData } from "./types";

const KEY = "funky-store-v1";
const AUTH = "funky-admin-auth";
export const DEMO_ADMIN = { email: "admin@funkycollection.demo", password: "Funky@#2003" };

type Ctx = {
  data: StoreData;
  hydrated: boolean;
  update: (fn: (d: StoreData) => StoreData) => void;
  log: (text: string) => void;
  isAdmin: boolean;
  login: (email: string, password: string, remember: boolean) => boolean;
  logout: () => void;
  resetDemo: () => void;
};
const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoreData>(initialData);
  const [hydrated, setHydrated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setData({ ...initialData, ...(JSON.parse(raw) as Partial<StoreData>) });
      setIsAdmin(localStorage.getItem(AUTH) === "1" || sessionStorage.getItem(AUTH) === "1");
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      console.warn("Storage full — large uploaded images may not be saved.");
    }
  }, [data, hydrated]);

  const update = useCallback((fn: (d: StoreData) => StoreData) => setData((d) => fn(d)), []);
  const log = useCallback(
    (text: string) =>
      setData((d) => ({ ...d, activity: [{ id: String(Date.now()) + Math.round(Math.random() * 1e4), text, at: new Date().toISOString() }, ...d.activity].slice(0, 60) })),
    [],
  );
  const login = useCallback((email: string, password: string, remember: boolean) => {
    if (email.trim().toLowerCase() !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) return false;
    (remember ? localStorage : sessionStorage).setItem(AUTH, "1");
    setIsAdmin(true);
    return true;
  }, []);
  const logout = useCallback(() => {
    localStorage.removeItem(AUTH);
    sessionStorage.removeItem(AUTH);
    setIsAdmin(false);
  }, []);
  const resetDemo = useCallback(() => setData({ ...initialData, activity: [{ id: "r" + Date.now(), text: "Reset demo data", at: new Date().toISOString() }] }), []);

  const value = useMemo(() => ({ data, hydrated, update, log, isAdmin, login, logout, resetDemo }), [data, hydrated, update, log, isAdmin, login, logout, resetDemo]);
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore outside StoreProvider");
  return c;
}
