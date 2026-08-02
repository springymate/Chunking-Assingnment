import { colorForChunk } from '../lib/colors'
import type { ChunkItem } from '../types'

interface OverlapVizProps {
  chunks: ChunkItem[]
  title?: string
}

interface OverlapPair {
  leftId: number
  rightId: number
  overlapStart: number
  overlapEnd: number
  text: string
}

function findOverlaps(chunks: ChunkItem[]): OverlapPair[] {
  const sorted = [...chunks].sort((a, b) => a.start - b.start || a.id - b.id)
  const pairs: OverlapPair[] = []

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i]
    const b = sorted[i + 1]
    const overlapStart = Math.max(a.start, b.start)
    const overlapEnd = Math.min(a.end, b.end)
    if (overlapEnd > overlapStart) {
      pairs.push({
        leftId: a.id,
        rightId: b.id,
        overlapStart,
        overlapEnd,
        text: a.text.slice(
          Math.max(0, overlapStart - a.start),
          Math.max(0, overlapEnd - a.start),
        ),
      })
    }
  }
  return pairs
}

export function OverlapViz({ chunks, title = 'Overlap Visualization' }: OverlapVizProps) {
  const overlaps = findOverlaps(chunks)

  return (
    <section className="border border-[var(--line)] bg-[var(--panel)] p-4">
      <h3 className="m-0 mb-1 text-sm font-semibold">{title}</h3>
      <p className="m-0 mb-3 text-xs text-[var(--muted)]">
        Shared character ranges between adjacent chunks (from offsets).
      </p>
      {!overlaps.length ? (
        <p className="m-0 text-sm text-[var(--muted)]">
          No overlapping spans detected between adjacent chunks.
        </p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {overlaps.map((o) => {
            const c1 = colorForChunk(o.leftId)
            const c2 = colorForChunk(o.rightId)
            return (
              <li
                key={`${o.leftId}-${o.rightId}-${o.overlapStart}`}
                className="border border-[var(--line)] p-3"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span style={{ color: c1.solid }}>Chunk {o.leftId}</span>
                  <span className="text-[var(--muted)]">↔</span>
                  <span style={{ color: c2.solid }}>Chunk {o.rightId}</span>
                  <span className="ml-auto font-mono text-[var(--muted)]">
                    {o.overlapEnd - o.overlapStart} chars · [{o.overlapStart}:{o.overlapEnd}]
                  </span>
                </div>
                <pre
                  className="m-0 overflow-auto whitespace-pre-wrap break-words px-2 py-1.5 font-mono text-xs"
                  style={{
                    background: `linear-gradient(90deg, ${c1.bg}, ${c2.bg})`,
                  }}
                >
                  {o.text || '(empty overlap)'}
                </pre>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
