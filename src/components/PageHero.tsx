import type { ReactNode } from 'react'

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="page-hero">
      <div className="ey">{eyebrow}</div>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </section>
  )
}

/** Encadré provisoire : rappelle quelle section de la maquette intégrer */
export function Todo({ children }: { children: ReactNode }) {
  return <div className="todo">À intégrer depuis la maquette : {children}</div>
}
