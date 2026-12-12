import { useQueries } from '@tanstack/react-query'
import { Link } from 'react-router'
import { formatNumber } from '../tables/domain/cells'
import { weekActivity } from '../tables/domain/weekActivity'
import { fetchTable } from '../tables/api'
import { useTables } from '../tables/hooks'
import type { Week } from './domain/review'

const MAX_TABLES = 8

/** Lo que tus tablas (trading, gastos…) registraron durante la semana que se revisa. No aparece si ninguna tuvo filas. */
export function TablesWeek({ week }: { week: Week }) {
  const tables = useTables()
  const list = (tables.data ?? []).slice(0, MAX_TABLES)
  const results = useQueries({ queries: list.map((t) => ({ queryKey: ['tables', 'one', t.id], queryFn: () => fetchTable(t.id) })) })

  const items = list.flatMap((t, i) => {
    const d = results[i]?.data
    const a = d ? weekActivity(d.columns, d.rows, week.from, week.to) : null
    return a ? [{ table: t, a }] : []
  })
  if (items.length === 0) return null

  return (
    <section className="card review-summary" aria-labelledby="review-tables">
      <h2 id="review-tables">Tus tablas esta semana</h2>
      <ul className="review-list review-tables">
        {items.map(({ table, a }) => (
          <li key={table.id}>
            <Link to={`/tablas/${table.id}`}>{table.name}</Link>{' '}
            <span className="muted small">
              {a.rows === 1 ? '1 fila' : `${a.rows} filas`}
              {a.stats && a.stats.n > 0 && (
                <>
                  {' · '}
                  resultado {a.stats.total > 0 ? '+' : ''}
                  {formatNumber(a.stats.total, 2)}
                  {a.stats.winRate !== null && ` · acierto ${Math.round(a.stats.winRate * 100)} %`}
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
