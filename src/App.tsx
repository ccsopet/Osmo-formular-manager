import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { parseCsvFile } from './utils/csv'
import { groupRowsIntoFormulas } from './utils/transform'
import { useAppStore } from './store'
import FormulaTable from './components/FormulaTable'
import FormulaDetails from './components/FormulaDetails'
import FormulaComparison from './components/FormulaComparison'

function App() {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { setFormulas, searchQuery, setSearchQuery, categoryFilter, setCategoryFilter, selectedFormulaId, comparisonFormulaIds, isComparisonMode, startComparison, exitComparison } = useAppStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Load sample CSV by default for demo
    const run = async () => {
      try {
        setLoading(true)
        const res = await fetch('/sample_formulas.csv')
        const blob = await res.blob()
        const file = new File([blob], 'sample_formulas.csv', { type: 'text/csv' })
        const rows = await parseCsvFile(file)
        const formulas = groupRowsIntoFormulas(rows)
        setFormulas(formulas)
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : 'Failed to load CSV')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [setFormulas])

  const { formulas } = useAppStore()
  const categories = useMemo(() => {
    const set = new Set<string>()
    formulas.forEach(f => set.add(f.category))
    return Array.from(set)
  }, [formulas])

  return (
    <div className="flex flex-col gap-4 max-w-[1280px] mx-auto p-4">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Fragrance Formula Manager</h1>
        <div className="flex gap-2 items-center">
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              setError(null)
              setLoading(true)
              try {
                const rows = await parseCsvFile(file)
                const formulas = groupRowsIntoFormulas(rows)
                setFormulas(formulas)
              } catch (err: unknown) {
                setError(err instanceof Error ? err.message : 'Failed to parse CSV')
              } finally {
                setLoading(false)
                if (fileInputRef.current) fileInputRef.current.value = ''
              }
            }}
          />
          <input
            className="min-w-[260px] px-3 py-2 border border-slate-200 rounded"
            placeholder="Search by name or notes"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="px-3 py-2 border border-slate-200 rounded"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </header>
      {loading && <div className="text-blue-600 text-center py-2">Loading…</div>}
      {error && <div className="text-center py-2 text-red-600 bg-red-50 border border-red-200 rounded">{error}</div>}
      
      {isComparisonMode ? (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded p-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-blue-900">Formula Comparison Mode</h2>
                <p className="text-sm text-blue-700">Comparing {comparisonFormulaIds.length} formula{comparisonFormulaIds.length !== 1 ? 's' : ''}.</p>
              </div>
              <button 
                onClick={exitComparison}
                className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              >
                Exit Comparison
              </button>
            </div>
          </div>
          <FormulaComparison />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              {comparisonFormulaIds.length > 0 && (
                <span>{comparisonFormulaIds.length} formula{comparisonFormulaIds.length !== 1 ? 's' : ''} selected for comparison</span>
              )}
            </div>
            <div className="flex gap-2">
              {comparisonFormulaIds.length >= 2 && (
                <button
                  onClick={startComparison}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                >
                  Compare Selected ({comparisonFormulaIds.length})
                </button>
              )}
            </div>
          </div>
          <div className="grid grid-cols-[2fr_1fr] gap-4">
            <div className="overflow-auto">
              <FormulaTable />
            </div>
            <div className="border-l border-slate-200 pl-4">
              <FormulaDetails />
              {!selectedFormulaId && <div className="text-slate-500 italic">Select a formula to view details</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
