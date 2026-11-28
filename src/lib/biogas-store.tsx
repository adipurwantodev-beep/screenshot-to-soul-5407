import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type QuizResult = {
  id: string;
  quizId: string;
  label: string;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
};

export type ProductionRecord = {
  id: string;
  label: string;
  feedstockId: string;
  kilogramsPerDay: number;
  scenario: "low" | "typical" | "high";
  dailyBiogas: number;
  methanePercent: number;
  savedAt: string;
};

export type WasteBreakdown = { feedstockId: string; kilogramsPerDay: number; note: string };

export type WasteScenarioRecord = {
  id: string;
  name: string;
  savedAt: string;
  breakdown: WasteBreakdown[];
  totalKilogramsPerDay: number;
  dailyBiogas: number;
  methaneVolume: number;
};

export type AppState = {
  completedLessons: string[];
  quizHistory: QuizResult[];
  bookmarks: string[];
  productionHistory: ProductionRecord[];
  wasteScenarios: WasteScenarioRecord[];
  preferences: { theme: "light" | "dark" };
};

const STORAGE_KEY = "biogas-educational-app.v1";

export function createEmptyAppState(): AppState {
  return {
    completedLessons: [],
    quizHistory: [],
    bookmarks: [],
    productionHistory: [],
    wasteScenarios: [],
    preferences: { theme: "light" },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function finiteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

export function parseStoredState(raw: string | null): AppState {
  const fallback = createEmptyAppState();
  if (raw === null) return fallback;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return fallback;

    const quizHistory = Array.isArray(parsed["quizHistory"])
      ? parsed["quizHistory"].filter((item): item is QuizResult => {
          if (!isRecord(item)) return false;
          return typeof item["id"] === "string" && typeof item["quizId"] === "string" &&
            typeof item["label"] === "string" && finiteNumber(item["score"]) &&
            finiteNumber(item["total"]) && finiteNumber(item["percent"]) &&
            typeof item["completedAt"] === "string";
        })
      : [];

    const productionHistory = Array.isArray(parsed["productionHistory"])
      ? parsed["productionHistory"].filter((item): item is ProductionRecord => {
          if (!isRecord(item)) return false;
          return typeof item["id"] === "string" && typeof item["label"] === "string" &&
            typeof item["feedstockId"] === "string" && finiteNumber(item["kilogramsPerDay"]) &&
            (item["scenario"] === "low" || item["scenario"] === "typical" || item["scenario"] === "high") &&
            finiteNumber(item["dailyBiogas"]) && finiteNumber(item["methanePercent"]) &&
            typeof item["savedAt"] === "string";
        })
      : [];

    const wasteScenarios = Array.isArray(parsed["wasteScenarios"])
      ? parsed["wasteScenarios"].filter((item): item is WasteScenarioRecord => {
          if (!isRecord(item) || !Array.isArray(item["breakdown"])) return false;
          const validBreakdown = item["breakdown"].every((row) => isRecord(row) &&
            typeof row["feedstockId"] === "string" && finiteNumber(row["kilogramsPerDay"]) &&
            typeof row["note"] === "string");
          return validBreakdown && typeof item["id"] === "string" && typeof item["name"] === "string" &&
            typeof item["savedAt"] === "string" && finiteNumber(item["totalKilogramsPerDay"]) &&
            finiteNumber(item["dailyBiogas"]) && finiteNumber(item["methaneVolume"]);
        })
      : [];

    const storedTheme = isRecord(parsed["preferences"]) ? parsed["preferences"]["theme"] : undefined;
    const preferences: AppState["preferences"] = storedTheme === "light" || storedTheme === "dark"
      ? { theme: storedTheme }
      : fallback.preferences;

    return {
      completedLessons: stringArray(parsed["completedLessons"]),
      quizHistory,
      bookmarks: stringArray(parsed["bookmarks"]),
      productionHistory,
      wasteScenarios,
      preferences,
    };
  } catch {
    return fallback;
  }
}

type StoreContextValue = {
  state: AppState;
  hydrated: boolean;
  setTheme: (theme: "light" | "dark") => void;
  completeLesson: (lessonId: string) => void;
  toggleBookmark: (bookmarkId: string) => void;
  recordQuiz: (result: QuizResult) => void;
  saveProduction: (record: ProductionRecord) => void;
  deleteProduction: (id: string) => void;
  saveWasteScenario: (scenario: WasteScenarioRecord) => void;
  deleteWasteScenario: (id: string) => void;
  resetData: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => createEmptyAppState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      setState(parseStoredState(window.localStorage.getItem(STORAGE_KEY)));
    } catch {
      setState(createEmptyAppState());
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // The app remains usable in memory when browser storage is unavailable or full.
    }
  }, [hydrated, state]);

  const completeLesson = useCallback((lessonId: string) => {
    setState((current) => current.completedLessons.includes(lessonId)
      ? current
      : { ...current, completedLessons: [...current.completedLessons, lessonId] });
  }, []);

  const toggleBookmark = useCallback((bookmarkId: string) => {
    setState((current) => ({
      ...current,
      bookmarks: current.bookmarks.includes(bookmarkId)
        ? current.bookmarks.filter((item) => item !== bookmarkId)
        : [...current.bookmarks, bookmarkId],
    }));
  }, []);

  const recordQuiz = useCallback((result: QuizResult) => {
    setState((current) => ({ ...current, quizHistory: [result, ...current.quizHistory].slice(0, 100) }));
  }, []);

  const saveProduction = useCallback((record: ProductionRecord) => {
    setState((current) => ({ ...current, productionHistory: [record, ...current.productionHistory].slice(0, 100) }));
  }, []);

  const deleteProduction = useCallback((id: string) => {
    setState((current) => ({ ...current, productionHistory: current.productionHistory.filter((item) => item.id !== id) }));
  }, []);

  const saveWasteScenario = useCallback((scenario: WasteScenarioRecord) => {
    setState((current) => ({ ...current, wasteScenarios: [scenario, ...current.wasteScenarios].slice(0, 100) }));
  }, []);

  const deleteWasteScenario = useCallback((id: string) => {
    setState((current) => ({ ...current, wasteScenarios: current.wasteScenarios.filter((item) => item.id !== id) }));
  }, []);

  const resetData = useCallback(() => setState(createEmptyAppState()), []);
  const setTheme = useCallback((theme: "light" | "dark") => {
    setState((current) => ({ ...current, preferences: { ...current.preferences, theme } }));
  }, []);

  return (
    <StoreContext.Provider value={{
      state, hydrated, setTheme, completeLesson, toggleBookmark, recordQuiz,
      saveProduction, deleteProduction, saveWasteScenario, deleteWasteScenario, resetData,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useAppStore(): StoreContextValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useAppStore must be used inside AppStoreProvider");
  return value;
}