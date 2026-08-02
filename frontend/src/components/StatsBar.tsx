import type { ChunkStats } from '../types'

interface StatsBarProps {
  label?: string
  stats: ChunkStats | null
}

export function StatsBar({ label, stats }: StatsBarProps) {
  if (!stats) {
    return (
      <div className="border border-dashed border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm text-[var(--muted)]">
        Stats appear after chunking.
      </div>
    )
  }

  const items = [
    { label: 'Chunks', value: String(stats.count) },
    { label: 'Avg size', value: String(stats.avg_size) },
    { label: 'Smallest', value: String(stats.min_size) },
    { label: 'Largest', value: String(stats.max_size) },
  ]

  return (
    <div className="border border-[var(--line)] bg-[var(--panel)] px-3 py-2">
      {label && <p className="mb-2 m-0 text-sm font-medium">{label}</p>}
      <dl className="m-0 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="text-xs text-[var(--muted)]">{item.label}</dt>
            <dd className="m-0 mt-0.5 font-mono text-base font-semibold text-[var(--ink)]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
