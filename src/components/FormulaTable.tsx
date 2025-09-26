import { useMemo } from "react";
import { useAppStore } from "../store";
import type { Formula, SortKey } from "../types";
import clsx from "clsx";

function sortFormulas(list: Formula[], key: SortKey, dir: "asc" | "desc") {
  const sorted = [...list].sort((a, b) => {
    const va = (a as unknown as Record<string, unknown>)[key] ?? "";
    const vb = (b as unknown as Record<string, unknown>)[key] ?? "";
    if (typeof va === "number" && typeof vb === "number") return va - vb;
    return String(va).localeCompare(String(vb));
  });
  return dir === "asc" ? sorted : sorted.reverse();
}

export default function FormulaTable() {
  const {
    formulas,
    searchQuery,
    categoryFilter,
    sortKey,
    sortDir,
    comparisonFormulaIds,
    setSort,
    setSelectedFormula,
    toggleComparisonFormula,
  } = useAppStore();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return formulas.filter((f) => {
      const matchesQuery = q
        ? f.name.toLowerCase().includes(q) || f.notes.toLowerCase().includes(q)
        : true;
      const matchesCategory = categoryFilter ? f.category === categoryFilter : true;
      return matchesQuery && matchesCategory;
    });
  }, [formulas, searchQuery, categoryFilter]);

  const sorted = useMemo(() => sortFormulas(filtered, sortKey, sortDir), [filtered, sortKey, sortDir]);

  const onHeaderClick = (key: SortKey) => () => setSort(key);

  return (
    <div className="overflow-auto border border-slate-200 rounded-lg">
      <table className="w-full border-collapse">
        <thead className="sticky top-0 bg-slate-50 z-[1]">
          <tr>
            <th className="px-3 py-2 text-left border-b border-slate-200 w-8">
              <span className="text-xs text-slate-500">Compare</span>
            </th>
            <Th label="Name" active={sortKey === "name"} dir={sortDir} onClick={onHeaderClick("name")} />
            <Th label="Created" active={sortKey === "createdAt"} dir={sortDir} onClick={onHeaderClick("createdAt")} />
            <Th label="Creator" active={sortKey === "creator"} dir={sortDir} onClick={onHeaderClick("creator")} />
            <Th label="Category" active={sortKey === "category"} dir={sortDir} onClick={onHeaderClick("category")} />
            <Th label="Total Cost" active={sortKey === "totalCost"} dir={sortDir} onClick={onHeaderClick("totalCost")} />
          </tr>
        </thead>
        <tbody>
          {sorted.map((f) => (
            <tr key={f.id} className="hover:bg-slate-50">
              <td className="px-3 py-2 border-b border-slate-100">
                <input
                  type="checkbox"
                  checked={comparisonFormulaIds.includes(f.id)}
                  onChange={(e) => {
                    e.stopPropagation();
                    toggleComparisonFormula(f.id);
                  }}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
              </td>
              <td 
                className="px-3 py-2 border-b border-slate-100 cursor-pointer" 
                onClick={() => setSelectedFormula(f.id)}
              >
                {f.name}
              </td>
              <td 
                className="px-3 py-2 border-b border-slate-100 cursor-pointer" 
                onClick={() => setSelectedFormula(f.id)}
              >
                {new Date(f.createdAt).toLocaleDateString()}
              </td>
              <td 
                className="px-3 py-2 border-b border-slate-100 cursor-pointer" 
                onClick={() => setSelectedFormula(f.id)}
              >
                {f.creator}
              </td>
              <td 
                className="px-3 py-2 border-b border-slate-100 cursor-pointer" 
                onClick={() => setSelectedFormula(f.id)}
              >
                <span className={clsx("px-2 py-0.5 rounded-full text-xs", pillClass(f.category))}>{f.category}</span>
              </td>
              <td 
                className="px-3 py-2 border-b border-slate-100 cursor-pointer" 
                onClick={() => setSelectedFormula(f.id)}
              >
                {f.totalCost !== undefined ? `$${f.totalCost.toFixed(2)}` : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {sorted.length === 0 && <div className="p-4 text-slate-500 text-center">No formulas found.</div>}
    </div>
  );
}

function Th({ label, active, dir, onClick }: { label: string; active: boolean; dir: "asc" | "desc"; onClick: () => void }) {
  return (
    <th className={clsx("select-none cursor-pointer px-3 py-2 text-left", { "text-slate-900": active, "text-slate-600": !active })} onClick={onClick}>
      <span>{label}</span>
      <span className="ml-1 text-slate-500">{active ? (dir === "asc" ? "▲" : "▼") : ""}</span>
    </th>
  );
}

function pillClass(category: string) {
  switch (category) {
    case "woody": return "bg-lime-100 text-lime-800";
    case "floral": return "bg-rose-100 text-rose-800";
    case "fresh": return "bg-teal-100 text-teal-800";
    case "oriental": return "bg-amber-100 text-amber-800";
    case "citrus": return "bg-yellow-100 text-yellow-800";
    case "gourmand": return "bg-violet-100 text-violet-800";
    case "green": return "bg-emerald-100 text-emerald-800";
    default: return "bg-indigo-100 text-indigo-800";
  }
}


