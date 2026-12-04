import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { isDev } from '../utils/placeholders'

interface Props {
  title: string
  tag?: string            // small label next to the title, e.g. "Planned workflow"
  hasContent: boolean
  missingText: string     // orange tag shown in development when there is nothing yet
  defaultOpen?: boolean
  children: ReactNode
}

/**
 * One collapsed row in the project summary. Click it to expand.
 * No content: hidden on the public site; in development it shows an orange tag.
 */
export function SummaryItem({ title, tag, hasContent, missingText, defaultOpen, children }: Props) {
  if (!hasContent && !isDev) return null

  if (!hasContent) {
    return (
      <div className="flex flex-wrap items-center gap-3 border border-dashed border-line bg-surface/40 px-4 py-3">
        <span className="font-medium text-muted">{title}</span>
        <span className="placeholder-chip">{missingText}</span>
      </div>
    )
  }

  return (
    // An open row spans both columns so wide content (equations, tables) has room
    <details open={defaultOpen} className="group border border-line bg-surface open:md:col-span-2">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-center gap-3 font-medium">
          {title}
          {tag && (
            <span className="rounded-sm border border-safety/60 px-1.5 py-0.5 font-mono text-[11px] font-normal uppercase tracking-wider text-safety">
              {tag}
            </span>
          )}
        </span>
        <ChevronRight
          size={16}
          className="shrink-0 text-muted transition-transform group-open:rotate-90"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-line p-4 sm:p-5">{children}</div>
    </details>
  )
}
