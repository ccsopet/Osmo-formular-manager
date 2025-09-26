import { useMemo } from "react";
import { useAppStore } from "../store";

export default function FormulaDetails() {
  const { formulas, selectedFormulaId, setSelectedFormula } = useAppStore();
  const formula = useMemo(() => formulas.find((f) => f.id === selectedFormulaId), [formulas, selectedFormulaId]);

  if (!formula) return null;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{formula.name}</h2>
        <button className="bg-slate-500 hover:bg-slate-600 text-white px-3 py-1.5 rounded" onClick={() => setSelectedFormula(undefined)}>Close</button>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        <div><span className="font-semibold">Creator:</span> {formula.creator}</div>
        <div><span className="font-semibold">Created:</span> {new Date(formula.createdAt).toLocaleDateString()}</div>
        <div><span className="font-semibold">Category:</span> {formula.category}</div>
        <div><span className="font-semibold">Total Cost:</span> {formula.totalCost !== undefined ? `$${formula.totalCost.toFixed(2)}` : "-"}</div>
      </div>
      <div className="bg-slate-50 p-2 rounded"><span className="font-semibold">Notes:</span> {formula.notes || "—"}</div>
      <div>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-2 py-1 text-left">Material</th>
              <th className="px-2 py-1 text-left">Quantity</th>
              <th className="px-2 py-1 text-left">Unit</th>
              <th className="px-2 py-1 text-left">Unit Cost</th>
              <th className="px-2 py-1 text-left">Cost</th>
            </tr>
          </thead>
          <tbody>
            {formula.materials.map((m) => (
              <tr key={m.materialId} className="border-b border-slate-100">
                <td className="px-2 py-1">{m.name}</td>
                <td className="px-2 py-1">{m.quantity}</td>
                <td className="px-2 py-1">{m.unit}</td>
                <td className="px-2 py-1">{m.unitCost !== undefined ? `$${m.unitCost.toFixed(2)}` : "-"}</td>
                <td className="px-2 py-1">{m.cost !== undefined ? `$${m.cost.toFixed(2)}` : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2">
        <a href={buildCsvDataUrl(formula)} download={`${formula.name}.csv`} className="inline-block px-3 py-2 bg-gray-900 text-white rounded hover:bg-gray-800">Export CSV</a>
      </div>
    </div>
  );
}

function buildCsvDataUrl(formula: { name: string; materials: { name: string; quantity: number; unit: string; unitCost?: number; cost?: number }[] }) {
  const headers = ["Material","Quantity","Unit","Unit Cost","Cost"];
  const rows = formula.materials.map(m => [m.name, m.quantity, m.unit, m.unitCost ?? "", m.cost ?? ""]);
  const lines = [headers, ...rows].map(r => r.join(",")).join("\n");
  return `data:text/csv;charset=utf-8,${encodeURIComponent(lines)}`;
}


