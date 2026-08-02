import { colorForChunk } from '../lib/colors'
import type { ChunkItem } from '../types'

interface ChunkListProps {
  title?: string
  chunks: ChunkItem[]
  hoveredId: number | null
  onHover: (id: number | null) => void
}

export function ChunkList({
  title = 'Generated Chunks',
  chunks,
  hoveredId,
  onHover,
}: ChunkListProps) {
  return (
    <div className="flex h-full min-h-[280px] flex-col border border-[var(--line)] bg-[var(--panel)]">
      <div className="border-b border-[var(--line)] px-3 py-2">
        <h3 className="m-0 text-sm font-semibold">{title}</h3>
        <p className="m-0 mt-0.5 text-xs text-[var(--muted)]">
          {chunks.length} chunk{chunks.length === 1 ? '' : 's'}
        </p>
      </div>
      <div className="flex-1 space-y-2 overflow-auto p-3">
        {!chunks.length && (
          <p className="m-0 px-1 text-sm text-[var(--muted)]">No chunks yet.</p>
        )}
        {chunks.map((chunk) => {
          const color = colorForChunk(chunk.id)
          const active = hoveredId === chunk.id
          return (
            <article
              key={chunk.id}
              onMouseEnter={() => onHover(chunk.id)}
              onMouseLeave={() => onHover(null)}
              className="border p-3"
              style={{
                borderColor: active ? color.border : 'var(--line)',
                backgroundColor: active ? color.bg : 'white',
              }}
            >
              <header className="mb-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <span
                    className="inline-block h-3 w-3 rounded-sm"
                    style={{ backgroundColor: color.solid }}
                    aria-hidden
                  />
                  Chunk {chunk.id}
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {chunk.length} chars · [{chunk.start}:{chunk.end}]
                </span>
              </header>
              <pre className="m-0 max-h-40 overflow-auto whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[var(--ink)]">
                {chunk.text}
              </pre>
            </article>
          )
        })}
      </div>
    </div>
  )
}
