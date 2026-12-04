import type { ReactNode } from 'react'

interface Props {
  title: string
  label?: string       // optional small mono label above the title
  children?: ReactNode // optional intro text under the title
}

export function SectionHeading({ title, label, children }: Props) {
  return (
    <div className="mb-8 max-w-2xl">
      {label && <p className="label-mono">{label}</p>}
      <h2 className={`${label ? 'mt-2 ' : ''}text-2xl font-semibold tracking-tight sm:text-3xl`}>{title}</h2>
      {children && <p className="mt-3 text-muted">{children}</p>}
    </div>
  )
}
