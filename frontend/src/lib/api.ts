import type { ChunkRequest, ChunkResponse } from '../types'

export async function chunkText(request: ChunkRequest): Promise<ChunkResponse> {
  const res = await fetch('/api/chunk', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  })

  if (!res.ok) {
    let detail = `Request failed (${res.status})`
    try {
      const data = await res.json()
      if (typeof data.detail === 'string') detail = data.detail
      else if (Array.isArray(data.detail)) {
        detail = data.detail.map((d: { msg?: string }) => d.msg ?? String(d)).join('; ')
      }
    } catch {
      /* ignore parse errors */
    }
    throw new Error(detail)
  }

  return res.json() as Promise<ChunkResponse>
}
