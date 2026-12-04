import { ArrowUpDown } from 'lucide-react'
import { useState } from 'react'
import type { ProjectUpdate } from '../data/types'
import { isDev, isPlaceholder } from '../utils/placeholders'
import { TechnicalGallery } from './TechnicalGallery'

/** Shows text, or an orange tag in development if it is still a [placeholder]. */
function Text({ value }: { value: string }) {
  return isPlaceholder(value) ? <span className="placeholder-chip">{value || '[Add text]'}</span> : <>{value}</>
}

/**
 * The project's progress timeline. Updates are written oldest to newest in the
 * data file; the page shows newest first, and a button flips the order.
 */
export function ProjectTimeline({ updates }: { updates: ProjectUpdate[] }) {
  const [newestFirst, setNewestFirst] = useState(true)
  const visible = updates.filter((u) => isDev || !u.placeholder)
  const ordered = newestFirst ? [...visible].reverse() : visible

  return (
    <section aria-labelledby="timeline-title" className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <h2 id="timeline-title" className="text-2xl font-semibold tracking-tight">
          Project timeline
        </h2>
        {visible.length > 1 && (
          <button
            type="button"
            onClick={() => setNewestFirst((v) => !v)}
            aria-label={`Showing ${newestFirst ? 'newest' : 'oldest'} updates first. Switch the order.`}
            className="inline-flex items-center gap-2 rounded-sm border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUpDown size={14} aria-hidden="true" />
            {newestFirst ? 'Newest first' : 'Oldest first'}
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8">
          {isDev ? (
            <span className="placeholder-chip">[Add updates to the updates list in src/data/projects.ts]</span>
          ) : (
            <p className="text-muted">No updates posted yet.</p>
          )}
        </div>
      ) : (
        <ol className="ml-1.5 mt-8 max-w-3xl border-l border-line">
          {ordered.map((u, i) => (
            <li key={`${u.title}-${i}`} className="relative pb-12 pl-8 last:pb-0">
              {/* Marker on the timeline line */}
              <span className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 bg-accent" aria-hidden="true" />
              {u.date && (
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  <Text value={u.date} />
                </p>
              )}
              <h3 className="mt-1 text-xl font-semibold leading-snug">
                <Text value={u.title} />
              </h3>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-ink/90">
                <Text value={u.description} />
              </p>
              {u.image && (
                <div className="mt-5 max-w-xl">
                  <TechnicalGallery images={[u.image]} />
                </div>
              )}
              {u.placeholder && isDev && <span className="placeholder-chip mt-3">Example entry</span>}
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
