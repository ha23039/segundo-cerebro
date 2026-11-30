import { describe, expect, it } from 'vitest'
import { weekActivity } from './weekActivity'
import type { TableColumn, TableRow } from './types'

const col = (id: string, name: string, type: TableColumn['type'], options: TableColumn['options'] = {}): TableColumn => ({ id, tableId: 't', name, type, options, position: 0 })
const row = (id: string, cells: TableRow['cells']): TableRow => ({ id, tableId: 't', cells, createdAt: '' })

const cols = [col('f', 'Fecha', 'fecha'), col('r', 'Resultado', 'numero')]
const rows = [row('1', { f: '2026-11-23', r: 100 }), row('2', { f: '2026-11-29', r: -40 }), row('3', { f: '2026-11-22', r: 999 }), row('4', { f: '2026-11-30', r: 5 }), row('5', { r: 7 })]

describe('weekActivity', () => {
  it('cuenta solo las filas de la semana, con los límites incluidos', () => {
    const a = weekActivity(cols, rows, '2026-11-23', '2026-11-29')
    expect(a?.rows).toBe(2)
    expect(a?.stats).toMatchObject({ n: 2, wins: 1, losses: 1, total: 60 })
  })
  it('sin columna Resultado solo cuenta filas', () => {
    expect(weekActivity([cols[0]], rows, '2026-11-23', '2026-11-29')).toEqual({ rows: 2, stats: null })
  })
  it('null sin fecha o sin actividad', () => {
    expect(weekActivity([cols[1]], rows, '2026-11-23', '2026-11-29')).toBeNull()
    expect(weekActivity(cols, rows, '2026-01-01', '2026-01-07')).toBeNull()
  })
  it('un resultado calculado por fórmula también cuenta', () => {
    const c = [col('f', 'Fecha', 'fecha'), col('a', 'A', 'numero'), col('r', 'Resultado', 'formula', { formula: '{A} * 2' })]
    expect(weekActivity(c, [row('1', { f: '2026-11-24', a: 5 })], '2026-11-23', '2026-11-29')?.stats?.total).toBe(10)
  })
})
