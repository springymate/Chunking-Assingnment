export type ChunkMethod = 'simple' | 'recursive'

export interface ChunkItem {
  id: number
  text: string
  start: number
  end: number
  length: number
}

export interface ChunkStats {
  count: number
  avg_size: number
  min_size: number
  max_size: number
}

export interface MethodResult {
  method: 'simple' | 'recursive'
  chunks: ChunkItem[]
  stats: ChunkStats
}

export interface ChunkResponse {
  results: MethodResult[]
}

export interface ChunkRequest {
  text: string
  method: ChunkMethod
  chunk_size: number
  chunk_overlap: number
  separators: string[]
}

export const DEFAULT_SEPARATORS = ['\n\n', '\n', '. ', ' ', '']

export function displaySeparator(sep: string): string {
  return sep
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t')
    .replace(/^$/, '(empty)')
}

export function parseSeparatorInput(raw: string): string {
  if (raw === '(empty)' || raw === '') return ''
  return raw.replace(/\\n/g, '\n').replace(/\\t/g, '\t')
}
