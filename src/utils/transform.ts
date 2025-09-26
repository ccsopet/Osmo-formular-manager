import dayjs from "dayjs";
import type { CsvFormulaRow, Formula, FormulaMaterial } from "../types";

export function groupRowsIntoFormulas(rows: CsvFormulaRow[]): Formula[] {
  const idToRows = new Map<string, CsvFormulaRow[]>();
  for (const row of rows) {
    const id = String(row.formula_id);
    const list = idToRows.get(id) ?? [];
    list.push(row);
    idToRows.set(id, list);
  }

  const formulas: Formula[] = [];
  for (const [id, group] of idToRows.entries()) {
    const first = group[0];
    const materials: FormulaMaterial[] = group.map((r) => {
      const quantityNum = typeof r.quantity === "string" ? parseFloat(r.quantity) : r.quantity;
      const unitCostNum = r.unit_cost !== undefined && r.unit_cost !== null
        ? (typeof r.unit_cost === "string" ? parseFloat(r.unit_cost) : r.unit_cost)
        : undefined;
      const cost = unitCostNum !== undefined && typeof quantityNum === "number"
        ? quantityNum * unitCostNum
        : undefined;
      return {
        materialId: String(r.material_id),
        name: r.material_name,
        quantity: Number.isFinite(quantityNum) ? (quantityNum as number) : 0,
        unit: r.unit,
        unitCost: Number.isFinite(unitCostNum as number) ? (unitCostNum as number) : undefined,
        cost: Number.isFinite(cost as number) ? (cost as number) : undefined,
      };
    });

    const totalCost = materials.reduce((sum, m) => sum + (m.cost ?? 0), 0);

    formulas.push({
      id,
      name: first.formula_name,
      createdAt: dayjs(first.created_at).toISOString(),
      creator: first.creator,
      category: first.category,
      notes: first.notes,
      materials,
      totalCost: Number.isFinite(totalCost) ? totalCost : undefined,
    });
  }

  // Stable sort by createdAt desc by default
  return formulas.sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf());
}


