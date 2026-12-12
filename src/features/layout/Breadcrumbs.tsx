import { Link } from 'react-router'

export interface Crumb {
  label: string
  /** Sin destino = la página actual. */
  to?: string
}

/** Migas de pan: «Inicio › Tablas › Mi journal». La última es la página actual y no es un enlace. */
export function Breadcrumbs({ items, className }: { items: readonly Crumb[]; className?: string }) {
  const all: Crumb[] = [{ label: 'Inicio', to: '/' }, ...items]
  return (
    <nav className={`breadcrumbs${className ? ` ${className}` : ''}`} aria-label="Migas de pan">
      <ol>
        {all.map((c, i) => {
          const last = i === all.length - 1
          return (
            <li key={`${i}-${c.label}`}>
              {last || !c.to ? (
                <span aria-current={last ? 'page' : undefined}>{c.label}</span>
              ) : (
                <Link to={c.to}>{c.label}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
