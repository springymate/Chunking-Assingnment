import type { MethodResult } from '../types'

interface ExportButtonsProps {
  results: MethodResult[]
}

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function toCsv(results: MethodResult[]): string {
  const rows = [['method', 'chunk_id', 'start', 'end', 'length', 'text']]
  for (const result of results) {
    for (const chunk of result.chunks) {
      const escaped = `"${chunk.text.replace(/"/g, '""')}"`
      rows.push([
        result.method,
        String(chunk.id),
        String(chunk.start),
        String(chunk.end),
        String(chunk.length),
        escaped,
      ])
    }
  }
  return rows.map((r) => r.join(',')).join('\n')
}

export function ExportButtons({ results }: ExportButtonsProps) {
  const disabled = !results.some((r) => r.chunks.length)

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={disabled}
        onClick={() =>
          download(
            'chunks.json',
            JSON.stringify(results, null, 2),
            'application/json',
          )
        }
        className="border border-[var(--line)] bg-white px-3 py-1.5 text-sm hover:bg-[var(--paper)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Export JSON
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => download('chunks.csv', toCsv(results), 'text/csv')}
        className="border border-[var(--line)] bg-white px-3 py-1.5 text-sm hover:bg-[var(--paper)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Export CSV
      </button>
    </div>
  )
}
