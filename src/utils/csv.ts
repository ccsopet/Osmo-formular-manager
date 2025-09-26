import Papa from "papaparse";
import type { CsvFormulaRow } from "../types";

export function parseCsvFile(file: File): Promise<CsvFormulaRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<CsvFormulaRow>(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        const data = (results.data || []).filter(Boolean) as CsvFormulaRow[];
        resolve(data);
      },
      error: (error) => reject(error),
    });
  });
}


