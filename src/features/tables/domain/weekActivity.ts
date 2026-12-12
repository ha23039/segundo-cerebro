import { computeStats, findResultColumn, numberOf, type Stats } from './analysis'
import { computeFormulas } from './formula'
import type { TableColumn, TableRow } from './types'

export interface WeekActivity {
  /** Filas cuya fecha cae dentro de la semana. */
  rows: number
  /** Resultados de esas filas, si la tabla tiene una columna «Resultado». */
  stats: Stats | null
}

/** Lo que una tabla registró entre dos fechas (ambas incluidas), según su primera columna de fecha; `null` si no tiene fecha o no hubo nada. */
export function weekActivity(columns: readonly TableColumn[], rows: readonly TableRow[], from: string, to: string): WeekActivity | null {
  const dateCol = columns.find((c) => c.type === 'fecha')
  if (!dateCol) return null
  const inWeek = rows.filter((r) => {
    const d = r.cells[dateCol.id]
    return typeof d === 'string' && d >= from && d <= to
  })
  if (inWeek.length === 0) return null
  const result = findResultColumn(columns)
  if (!result) return { rows: inWeek.length, stats: null }
  const computed = computeFormulas(columns, inWeek)
  const values = inWeek.map((r) => numberOf(result, r, computed)).filter((v): v is number => v !== null)
  return { rows: inWeek.length, stats: values.length ? computeStats(values) : null }
}
