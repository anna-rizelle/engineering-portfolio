import type { ReactNode } from 'react'
import type { Project } from '../data/types'
import { isDev, isPlaceholder } from '../utils/placeholders'

function Item({ label, children, missing, wide }: { label: string; children?: ReactNode; missing: string; wide?: boolean }) {
  if (!children && !isDev) return null
  return (
    <div className={wide ? 'basis-full' : ''}>
      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{label}</dt>
      <dd className="mt-1 text-sm">{children || <span className="placeholder-chip">{missing}</span>}</dd>
    </div>
  )
}

/** Compact facts about the project in one strip. Missing facts are skipped on the public site. */
export function ProjectSnapshot({ project: p }: { project: Project }) {
  const team = p.teamType === 'team' ? 'Team project' : p.teamType === 'individual' ? 'Individual project' : undefined
  const role = isPlaceholder(p.role) ? undefined : p.role
  const hasAny = !!(p.duration || team || role || p.tools.length > 0)
  if (!hasAny && !isDev) return null

  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5">
      <Item label="Duration" missing="[Add duration]">{p.duration}</Item>
      <Item label="Project type" missing="[Individual or team?]">{team}</Item>
      <Item label="My role" missing="[Add your specific responsibilities]" wide>{role}</Item>
      <Item label="Tools & software" missing="[Add tools you actually used]" wide>
        {p.tools.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {p.tools.map((t) => (
              <li key={t} className="rounded-sm border border-line px-2 py-0.5 font-mono text-xs">
                {t}
              </li>
            ))}
          </ul>
        )}
      </Item>
    </dl>
  )
}
