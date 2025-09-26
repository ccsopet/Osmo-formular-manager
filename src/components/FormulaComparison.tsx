import { useMemo } from "react";
import { useAppStore } from "../store";
import type { FormulaMaterial } from "../types";

export default function FormulaComparison() {
  const { formulas, comparisonFormulaIds, clearComparison, exitComparison } = useAppStore();
  
  const comparisonFormulas = useMemo(() => {
    return formulas.filter(f => comparisonFormulaIds.includes(f.id));
  }, [formulas, comparisonFormulaIds]);


  // Get all unique materials across all formulas
  const allMaterials = useMemo(() => {
    const materialMap = new Map<string, FormulaMaterial & { formulas: string[] }>();
    
    comparisonFormulas.forEach(formula => {
      formula.materials.forEach(material => {
        const key = material.materialId;
        if (materialMap.has(key)) {
          materialMap.get(key)!.formulas.push(formula.name);
        } else {
          materialMap.set(key, {
            ...material,
            formulas: [formula.name]
          });
        }
      });
    });
    
    return Array.from(materialMap.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [comparisonFormulas]);
  
  if (comparisonFormulas.length === 0) {
    return (
      <div className="p-4 text-slate-500 text-center">
        Select formulas to compare (check the boxes in the table)
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Comparing {comparisonFormulas.length} formula{comparisonFormulas.length !== 1 ? 's' : ''}
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={clearComparison}
            className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
          >
            Clear Selection
          </button>
          <button 
            onClick={exitComparison}
            className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
          >
            Back to Table
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {comparisonFormulas.map(formula => (
          <div key={formula.id} className="p-3 bg-slate-50 rounded border">
            <div className="font-medium">{formula.name}</div>
            <div className="text-sm text-slate-600">
              {formula.creator} • {formula.category} • {formula.materials.length} materials
              {formula.totalCost !== undefined && ` • $${formula.totalCost.toFixed(2)}`}
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="px-3 py-2 text-left border-b">Material</th>
              <th className="px-3 py-2 text-left border-b">Unit</th>
              {comparisonFormulas.map(formula => (
                <th key={formula.id} className="px-3 py-2 text-left border-b min-w-[100px]">
                  {formula.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allMaterials.map(material => (
              <tr key={material.materialId} className="border-b border-slate-200">
                <td className="px-3 py-2">
                  <div className="font-medium">{material.name}</div>
                  <div className="text-xs text-slate-500">
                    {material.formulas.length === comparisonFormulas.length ? 'All formulas' : `${material.formulas.join(', ')}`}
                  </div>
                </td>
                <td className="px-3 py-2 text-sm text-slate-600">{material.unit}</td>
                {comparisonFormulas.map(formula => {
                  const formulaMaterial = formula.materials.find(m => m.materialId === material.materialId);
                  return (
                    <td key={formula.id} className="px-3 py-2 text-sm">
                      {formulaMaterial ? (
                        <div>
                          <div className="font-medium">{formulaMaterial.quantity}</div>
                          {formulaMaterial.unitCost !== undefined && (
                            <div className="text-xs text-slate-500">
                              ${formulaMaterial.unitCost.toFixed(2)}/unit
                            </div>
                          )}
                          {formulaMaterial.cost !== undefined && (
                            <div className="text-xs text-green-600">
                              ${formulaMaterial.cost.toFixed(2)}
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-sm text-slate-600">
        <strong>Summary:</strong> {allMaterials.length} unique materials across {comparisonFormulas.length} formulas
      </div>
    </div>
  );
}
