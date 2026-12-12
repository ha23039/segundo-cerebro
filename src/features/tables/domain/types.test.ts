import { describe, expect, it } from 'vitest'
import { choiceTone, type TableColumn } from './types'

const col = (options: TableColumn['options']): TableColumn => ({ id: 'c', tableId: 't', name: 'Tipo', type: 'lista', options, position: 0 })

describe('choiceTone', () => {
  it('sin color elegido, usa la posición en la lista', () => {
    const c = col({ choices: ['A', 'B', 'C'] })
    expect(choiceTone(c, 'A')).toBe('0')
    expect(choiceTone(c, 'C')).toBe('2')
    expect(choiceTone(c, 'Borrada')).toBe('x')
  })
  it('el color elegido manda; 7 es gris', () => {
    const c = col({ choices: ['A', 'B'], colors: { A: 5, B: 7 } })
    expect(choiceTone(c, 'A')).toBe('5')
    expect(choiceTone(c, 'B')).toBe('x')
  })
})
