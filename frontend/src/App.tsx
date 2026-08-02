import { useEffect, useRef, useState } from 'react'
import { ChunkSettings } from './components/ChunkSettings'
import { CompareView } from './components/CompareView'
import { ExportButtons } from './components/ExportButtons'
import { RagExplainer } from './components/RagExplainer'
import { SourceInput } from './components/SourceInput'
import { chunkText } from './lib/api'
import type { ChunkMethod, ChunkResponse, MethodResult } from './types'

const SAMPLE = `Retrieval-Augmented Generation (RAG) combines search with large language models.

First, documents are split into chunks. Chunk size and overlap strongly affect what the retriever can find.

Simple (character) chunking cuts text at fixed lengths. It is fast, but it often breaks sentences and paragraphs in the middle.

Recursive character chunking tries larger separators first — double newlines, then newlines, then sentences, then spaces — so semantic units stay intact whenever possible.

For simple chunking, overlap copies a trailing slice of one chunk into the next. That reduces the chance that a relevant phrase is cut off at a boundary.`

const DEFAULT_SEPARATORS = ['\n\n', '\n', '. ', ' ', '']

export default function App() {
  const [text, setText] = useState(SAMPLE)
  const [method, setMethod] = useState<ChunkMethod>('simple')
  const [chunkSize, setChunkSize] = useState(200)
  const [chunkOverlap, setChunkOverlap] = useState(40)
  const [separators, setSeparators] = useState<string[]>(DEFAULT_SEPARATORS)
  const [results, setResults] = useState<MethodResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const requestId = useRef(0)

  useEffect(() => {
    if (!text.trim()) {
      setResults([])
      setError(null)
      return
    }
    if (method === 'simple' && chunkOverlap >= chunkSize) {
      setError('chunk_overlap must be less than chunk_size')
      setResults([])
      return
    }

    const id = ++requestId.current
    setLoading(true)
    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const data: ChunkResponse = await chunkText({
            text,
            method,
            chunk_size: chunkSize,
            chunk_overlap: method === 'recursive' ? 0 : chunkOverlap,
            separators,
          })
          if (id !== requestId.current) return
          setResults(data.results)
          setError(null)
        } catch (err) {
          if (id !== requestId.current) return
          setError(err instanceof Error ? err.message : 'Chunking failed')
          setResults([])
        } finally {
          if (id === requestId.current) setLoading(false)
        }
      })()
    }, 300)

    return () => window.clearTimeout(timer)
  }, [text, method, chunkSize, chunkOverlap, separators])

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <header className="mb-6">
        <h1 className="m-0 text-2xl font-semibold text-[var(--ink)]">
          Chunking Visualizer
        </h1>
        <p className="m-0 mt-1 text-sm text-[var(--muted)]">
          Split text with Simple or Recursive chunking. Upload a PDF or paste text.
        </p>
      </header>

      <div className="space-y-4">
        <SourceInput text={text} onTextChange={setText} />
        <ChunkSettings
          method={method}
          chunkSize={chunkSize}
          chunkOverlap={chunkOverlap}
          separators={separators}
          onMethodChange={setMethod}
          onChunkSizeChange={setChunkSize}
          onChunkOverlapChange={setChunkOverlap}
          onSeparatorsChange={setSeparators}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[var(--muted)]">
            {loading ? 'Updating…' : error ? (
              <span className="text-[var(--warn)]">{error}</span>
            ) : null}
          </div>
          <ExportButtons results={results} />
        </div>

        <CompareView text={text} results={results} />

        <RagExplainer />
      </div>
    </div>
  )
}
