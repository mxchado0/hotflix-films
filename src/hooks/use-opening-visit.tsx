import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

const OpeningVisitContext = createContext<{ entered: boolean; markEntered: () => void } | null>(null);

export function OpeningVisitProvider({ initialPath, children }: { initialPath: string; children: ReactNode }) {
  // Keep navigation history above the keyed route frame, without shared SSR state.
  const [entered, setEntered] = useState(initialPath !== "/");
  const markEntered = useCallback(() => setEntered(true), []);
  const value = useMemo(() => ({ entered, markEntered }), [entered, markEntered]);
  return <OpeningVisitContext.Provider value={value}>{children}</OpeningVisitContext.Provider>;
}

export function useOpeningVisit() {
  const context = useContext(OpeningVisitContext);
  if (!context) throw new Error("useOpeningVisit requires OpeningVisitProvider");
  return context;
}