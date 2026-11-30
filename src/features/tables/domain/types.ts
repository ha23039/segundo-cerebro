export const COLUMN_TYPES = [
  { id: 'texto', label: 'Texto' },
  { id: 'numero', label: 'Número' },
  { id: 'fecha', label: 'Fecha' },
  { id: 'lista', label: 'Lista de opciones' },
  { id: 'casilla', label: 'Casilla (sí / no)' },
  { id: 'items', label: 'Lista de ítems' },
  { id: 'formula', label: 'Fórmula' },
] as const

export type ColumnType = (typeof COLUMN_TYPES)[number]['id']

export const isColumnType = (v: string): v is ColumnType => COLUMN_TYPES.some((t) => t.id === v)

export type Footer = 'suma' | 'media' | 'ninguno'

export interface ColumnOptions {
  /** Opciones de una columna `lista`. */
  choices?: string[]
  /** Decimales que se muestran en `numero` y `formula` (por defecto, los necesarios hasta 6). */
  decimals?: number
  /** Resumen al pie de la tabla para `numero` y `formula`. */
  footer?: Footer
  /** Texto de la fórmula, p. ej. `{Salida} - {Entrada}`. */
  formula?: string
  /** Valor de las filas nuevas: el texto o número, la opción, `hoy` en fechas o `si` en casillas. */
  default?: string
  /** `signo`: verde si el valor es positivo, rojo si es negativo (número y fórmula). */
  tone?: 'signo'
  /** Ancho de la columna en píxeles; sin él, se ajusta al contenido. */
  width?: number
  /** Color de cada opción de una lista: 0 a 6 son los colores de la paleta y 7 es gris. Las que no figuran se colorean solas. */
  colors?: Record<string, number>
}

/** Tono de la etiqueta de una opción (para `data-tone`): el elegido o, si no, uno según su posición en la lista. */
export function choiceTone(col: Pick<TableColumn, 'options'>, picked: string): string {
  const own = col.options.colors?.[picked]
  if (own !== undefined) return own >= 7 ? 'x' : String(own)
  const i = (col.options.choices ?? []).indexOf(picked)
  return i >= 0 ? String(i % 7) : 'x'
}

export interface TableColumn {
  id: string
  tableId: string
  name: string
  type: ColumnType
  options: ColumnOptions
  position: number
}

export interface Item {
  t: string
  d: boolean
}

/** Valor guardado de una celda; `undefined` es vacía. */
export type CellValue = string | number | boolean | Item[] | undefined

export type Cells = Record<string, CellValue>

export interface TableRow {
  id: string
  tableId: string
  cells: Cells
  createdAt: string
}

export interface JournalTable {
  id: string
  name: string
  position: number
  deletedAt: string | null
  /** Filas de la tabla; solo viene en el listado. */
  rowCount?: number
}

/** Anchos que se pueden elegir para una columna. */
export const COLUMN_WIDTHS = [
  { px: 90, label: 'Estrecha' },
  { px: 140, label: 'Normal' },
  { px: 220, label: 'Ancha' },
  { px: 320, label: 'Muy ancha' },
] as const

export const LIMITS = {
  tableName: 60,
  columnName: 40,
  text: 500,
  items: 50,
  itemText: 100,
  choices: 30,
  choiceText: 30,
  formula: 200,
  columns: 30,
  rows: 5000,
  numberMax: 1e12,
} as const
