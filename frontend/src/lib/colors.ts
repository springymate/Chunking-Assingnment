const PALETTE = [
  { bg: 'rgba(13, 115, 119, 0.22)', border: '#0d7377', solid: '#0d7377' },
  { bg: 'rgba(196, 92, 38, 0.20)', border: '#c45c26', solid: '#c45c26' },
  { bg: 'rgba(45, 90, 160, 0.20)', border: '#2d5aa0', solid: '#2d5aa0' },
  { bg: 'rgba(120, 80, 160, 0.20)', border: '#7850a0', solid: '#7850a0' },
  { bg: 'rgba(40, 130, 70, 0.20)', border: '#288246', solid: '#288246' },
  { bg: 'rgba(180, 120, 30, 0.22)', border: '#b4781e', solid: '#b4781e' },
  { bg: 'rgba(160, 50, 80, 0.18)', border: '#a03250', solid: '#a03250' },
  { bg: 'rgba(30, 120, 140, 0.20)', border: '#1e788c', solid: '#1e788c' },
]

export type ChunkColor = (typeof PALETTE)[number]

export function colorForChunk(id: number): ChunkColor {
  return PALETTE[(id - 1) % PALETTE.length]
}
