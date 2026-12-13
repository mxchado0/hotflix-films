import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const STORAGE_KEY = "hotflix-minha-lista";

type MyListContextValue = {
  ids: string[];
  ready: boolean;
  has: (id: string) => boolean;
  toggle: (id: string) => boolean;
};

const MyListContext = createContext<MyListContextValue | null>(null);

export function MyListProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(parsed)) {
        setIds(parsed.filter((id): id is string => typeof id === "string"));
      }
    } catch {
      setIds([]);
    } finally {
      setReady(true);
    }
  }, []);

  const value = useMemo<MyListContextValue>(() => ({
    ids,
    ready,
    has: (id) => ids.includes(id),
    toggle: (id) => {
      const added = !ids.includes(id);
      setIds((current) => {
        const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return next;
      });
      return added;
    },
  }), [ids, ready]);

  return <MyListContext.Provider value={value}>{children}</MyListContext.Provider>;
}

export function useMyList() {
  const context = useContext(MyListContext);
  if (!context) throw new Error("useMyList precisa estar dentro de MyListProvider");
  return context;
}
