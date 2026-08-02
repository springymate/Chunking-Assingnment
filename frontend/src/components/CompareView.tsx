import { useState } from 'react'
import type { MethodResult } from '../types'
import { ChunkList } from './ChunkList'
import { OriginalTextPanel } from './OriginalTextPanel'
import { OverlapViz } from './OverlapViz'
import { StatsBar } from './StatsBar'

interface CompareViewProps {
  text: string
  results: MethodResult[]
}

export function CompareView({ text, results }: CompareViewProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const result = results[0]
  const chunks = result?.chunks ?? []
  const showOverlap = result?.method === 'simple'

  return (
    <div className="space-y-4">
      <StatsBar
        label={result ? `${capitalize(result.method)} stats` : undefined}
        stats={result?.stats ?? null}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <OriginalTextPanel
          text={text}
          chunks={chunks}
          hoveredId={hoveredId}
          onHover={setHoveredId}
        />
        <ChunkList
          chunks={chunks}
          hoveredId={hoveredId}
          onHover={setHoveredId}
        />
      </div>
      {showOverlap && <OverlapViz chunks={chunks} />}
    </div>
  )
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
