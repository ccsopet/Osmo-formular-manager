export type CsvFormulaRow = {
  formula_id: string;
  formula_name: string;
  created_at: string; // ISO or date-like string
  creator: string;
  category: string; // e.g., floral, woody, fresh
  notes: string;
  material_id: string;
  material_name: string;
  quantity: string | number; // grams or percent depending on CSV
  unit: string; // g, %, ml, etc.
  unit_cost?: string | number; // cost per unit
};

export type FormulaMaterial = {
  materialId: string;
  name: string;
  quantity: number;
  unit: string;
  unitCost?: number;
  cost?: number; // derived = quantity * unitCost (if compatible unit)
};

export type FormulaMeta = {
  id: string;
  name: string;
  createdAt: string; // ISO
  creator: string;
  category: string;
  notes: string;
};

export type Formula = FormulaMeta & {
  materials: FormulaMaterial[];
  totalCost?: number;
};

export type SortKey =
  | "name"
  | "createdAt"
  | "creator"
  | "category"
  | "totalCost";

export type SortDir = "asc" | "desc";


