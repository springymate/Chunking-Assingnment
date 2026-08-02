import { useMemo } from 'react'
import { colorForChunk } from '../lib/colors'
import type { ChunkItem } from '../types'

interface OriginalTextPanelProps {
  text: string
  chunks: ChunkItem[]
  hoveredId: number | null
  onHover: (id: number | null) => void
}

interface Segment {
  text: string
  chunkIds: number[]
  start: number
}

function buildSegments(text: string, chunks: ChunkItem[]): Segment[] {
  if (!text) return []
  if (!chunks.length) return [{ text, chunkIds: [], start: 0 }]

  const bounds = new Set<number>([0, text.length])
  for (const c of chunks) {
    bounds.add(Math.max(0, Math.min(text.length, c.start)))
    bounds.add(Math.max(0, Math.min(text.length, c.end)))
  }
  const points = [...bounds].sort((a, b) => a - b)
  const segments: Segment[] = []

  for (let i = 0; i < points.length - 1; i++) {
    const start = points[i]
    const end = points[i + 1]
    if (start === end) continue
    const chunkIds = chunks
      .filter((c) => c.start < end && c.end > start)
      .map((c) => c.id)
    segments.push({ text: text.slice(start, end), chunkIds, start })
  }
  return segments
}

export function OriginalTextPanel({
  text,
  chunks,
  hoveredId,
  onHover,
}: OriginalTextPanelProps) {
  const segments = useMemo(() => buildSegments(text, chunks), [text, chunks])

  return (
    <div className="flex h-full min-h-[280px] flex-col border border-[var(--line)] bg-[var(--panel)]">
      <div className="border-b border-[var(--line)] px-3 py-2">
        <h3 className="m-0 text-sm font-semibold">Original Text</h3>
        <p className="m-0 mt-0.5 text-xs text-[var(--muted)]">
          Highlights show chunk coverage. Hover to sync with the list.
        </p>
      </div>
      <div className="flex-1 overflow-auto p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap">
        {!text ? (
          <p className="m-0 text-[var(--muted)]">Paste or upload text to begin.</p>
        ) : (
          segments.map((seg, i) => {
            const primary = seg.chunkIds[0]
            const color = primary ? colorForChunk(primary) : null
            const isHovered = hoveredId !== null && seg.chunkIds.includes(hoveredId)
            const isOverlap = seg.chunkIds.length > 1
            return (
              <span
                key={`${seg.start}-${i}`}
                onMouseEnter={() => onHover(primary ?? null)}
                onMouseLeave={() => onHover(null)}
                title={
                  seg.chunkIds.length
                    ? `Chunk${seg.chunkIds.length > 1 ? 's' : ''} ${seg.chunkIds.join(', ')}${
                        isOverlap ? ' (overlap)' : ''
                      }`
                    : undefined
                }
                style={{
                  backgroundColor: color
                    ? isHovered
                      ? color.border + '55'
                      : color.bg
                    : undefined,
                  outline: isHovered ? `2px solid ${color?.border}` : undefined,
                  boxShadow: isOverlap ? `inset 0 -2px 0 ${color?.border ?? '#888'}` : undefined,
                  borderRadius: 2,
                }}
              >
                {seg.text}
              </span>
            )
          })
        )}
      </div>
    </div>
  )
}
