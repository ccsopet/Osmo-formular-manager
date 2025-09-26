import { create } from "zustand";
import type { Formula, SortDir, SortKey } from "./types";

type AppState = {
  formulas: Formula[];
  searchQuery: string;
  categoryFilter: string;
  sortKey: SortKey;
  sortDir: SortDir;
  selectedFormulaId?: string;
  comparisonFormulaIds: string[];
  isComparisonMode: boolean;
  setFormulas: (f: Formula[]) => void;
  setSearchQuery: (q: string) => void;
  setCategoryFilter: (c: string) => void;
  setSort: (key: SortKey) => void;
  setSelectedFormula: (id?: string) => void;
  toggleComparisonFormula: (id: string) => void;
  clearComparison: () => void;
  startComparison: () => void;
  exitComparison: () => void;
};

export const useAppStore = create<AppState>((set, get) => ({
  formulas: [],
  searchQuery: "",
  categoryFilter: "",
  sortKey: "createdAt",
  sortDir: "desc",
  selectedFormulaId: undefined,
  comparisonFormulaIds: [],
  isComparisonMode: false,
  setFormulas: (f) => set({ formulas: f }),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setCategoryFilter: (c) => set({ categoryFilter: c }),
  setSort: (key) => {
    const { sortKey, sortDir } = get();
    if (key === sortKey) {
      set({ sortDir: sortDir === "asc" ? "desc" : "asc" });
    } else {
      set({ sortKey: key, sortDir: "asc" });
    }
  },
  setSelectedFormula: (id) => set({ selectedFormulaId: id }),
  toggleComparisonFormula: (id) => {
    const { comparisonFormulaIds } = get();
    const isSelected = comparisonFormulaIds.includes(id);
    if (isSelected) {
      set({ comparisonFormulaIds: comparisonFormulaIds.filter(fid => fid !== id) });
    } else {
      set({ comparisonFormulaIds: [...comparisonFormulaIds, id] });
    }
  },
  clearComparison: () => set({ comparisonFormulaIds: [] }),
  startComparison: () => {
    const { comparisonFormulaIds } = get();
    if (comparisonFormulaIds.length >= 2) {
      set({ isComparisonMode: true });
    }
  },
  exitComparison: () => set({ isComparisonMode: false }),
}));


