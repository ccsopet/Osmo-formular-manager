## Fragrance Formula Manager (Osmo Take‑Home)

A React + TypeScript app for browsing and comparing fragrance formulas from CSV data. Built for perfumers to analyze their formulas with advanced comparison features.

### Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` (or the port shown in terminal).

The app auto-loads `public/sample_formulas.csv` with 9 sample formulas. You can upload your own CSV via the file input.

### Submission

- **GitHub Repository**: [Your repo link here]
- **Live Demo**: Deploy using `npm run build` (output: `dist/`) to Vercel/Netlify
- **Local Setup**: `npm install && npm run dev`

### CSV Format

Expected headers (one row per material):

```
formula_id,formula_name,created_at,creator,category,notes,material_id,material_name,quantity,unit,unit_cost
```

Notes:
- `created_at`: any parseable date string
- `quantity`: numeric; unit given in `unit` (e.g. g, %, ml)
- `unit_cost` (optional): cost per unit; if present, per-material `cost` = `quantity * unit_cost`, and `totalCost` is the sum of costs

### Features

#### ✅ Must Have (All Implemented)
- **Formula Table**
  - Display all grouped formulas in sortable table
  - Click column headers to sort by name, created date, creator, category, or total cost
  - Search by name or notes (case-insensitive)
  - Category filter dropdown (floral/woody/fresh/oriental/citrus/gourmand/green)

- **Formula Details**
  - Click a row to view complete materials breakdown
  - Show quantities, units, unit costs, and calculated costs
  - Display formula metadata (creator, date, category, notes, total cost)
  - Export current formula to CSV

#### ✅ Nice to Have (Implemented)
- **Formula Comparison** - Select 2+ formulas to compare materials side-by-side
- **Total Cost Calculation** - Automatic cost calculation from material quantities and unit costs
- **Category Filtering** - Filter formulas by fragrance category
- **CSV Export** - Export individual formulas to CSV format

### Technical Approach

#### Data Processing
- **CSV Parsing**: `papaparse` for robust CSV file handling
- **Data Transformation**: Group rows by `formula_id` into structured `Formula` objects
- **Cost Calculation**: Automatic calculation of material and total formula costs
- **Date Handling**: `dayjs` for consistent date parsing and sorting

#### State Management
- **Zustand**: Lightweight global state management
- **State Structure**: Formulas, search query, filters, sorting, comparison selection
- **Actions**: Toggle comparison, clear selections, mode switching

#### UI Architecture
- **Components**:
  - `FormulaTable.tsx`: Sortable table with search and filtering
  - `FormulaDetails.tsx`: Materials breakdown and export
  - `FormulaComparison.tsx`: Side-by-side material comparison
  - `App.tsx`: Main layout and file upload
- **Styling**: Tailwind CSS for utility-first responsive design
- **TypeScript**: Full type safety throughout the application

### Assumptions & Trade-offs

#### Design Decisions
- **Cost Calculation**: Simple multiplication of `quantity × unit_cost` (no unit conversions)
- **Data Validation**: Minimal CSV validation for speed; assumes stable field names
- **Client-Side Only**: No server required; all processing happens in browser
- **Default Sorting**: Newest formulas first (`createdAt` descending)

#### Technical Trade-offs
- **State Management**: Zustand chosen over Redux for simplicity and performance
- **Styling**: Tailwind CSS for rapid development and consistency
- **CSV Parsing**: PapaParse for robust handling of various CSV formats
- **No Backend**: Focus on frontend functionality as specified

### Sample Data

The included `sample_formulas.csv` contains:
- **9 fragrance formulas** across 7 categories
- **Shared materials** to demonstrate comparison features
- **Realistic cost data** for testing calculations
- **Multiple creators** and creation dates for sorting

### Questions & Considerations

1. **Unit Conversions**: Should the app handle unit conversions (ml ↔ g) based on material density?
2. **Validation**: Would you prefer stricter CSV schema validation with detailed error messages?
3. **Performance**: For very large datasets, would pagination or virtual scrolling be preferred?
4. **Export Formats**: Should we support additional export formats (PDF, Excel) beyond CSV?

### Production Considerations (Future Enhancements)

- **Data Validation**: Robust CSV schema validation with detailed error reporting
- **Unit Conversions**: Material density-based unit conversions (ml ↔ g)
- **Performance**: Pagination/virtualized tables for large datasets (1000+ formulas)
- **Advanced Features**: Formula versioning, batch operations, advanced analytics
- **Backend Integration**: API endpoints for formula storage and retrieval