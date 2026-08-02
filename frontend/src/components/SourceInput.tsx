import { useRef, useState } from 'react'
import { extractTextFromPdf } from '../lib/pdf'

interface SourceInputProps {
  text: string
  onTextChange: (text: string) => void
}

export function SourceInput({ text, onTextChange }: SourceInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [pdfName, setPdfName] = useState<string | null>(null)
  const [extracting, setExtracting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  async function handleFile(file: File | undefined) {
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please upload a PDF file.')
      return
    }
    setError(null)
    setExtracting(true)
    setPdfName(file.name)
    try {
      const extracted = await extractTextFromPdf(file)
      if (!extracted) {
        setError('No extractable text found in this PDF (it may be image-only).')
        onTextChange('')
      } else {
        onTextChange(extracted)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to extract PDF text')
    } finally {
      setExtracting(false)
    }
  }

  return (
    <section className="border border-[var(--line)] bg-[var(--panel)] p-4">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="m-0 text-lg font-semibold text-[var(--ink)]">
            Upload PDF / Paste Text
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Extracted text is sent to the backend for chunking.
          </p>
        </div>
        <span className="font-mono text-xs text-[var(--muted)]">
          {text.length.toLocaleString()} chars
          {pdfName ? ` · ${pdfName}` : ''}
        </span>
      </div>

      <div
        className={`mb-3 flex cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-5 ${
          dragOver
            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
            : 'border-[var(--line)] bg-[var(--paper)]'
        }`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          void handleFile(e.dataTransfer.files[0])
        }}
      >
        <p className="m-0 text-sm text-[var(--ink)]">
          {extracting ? 'Extracting PDF text…' : 'Drop a PDF here or click to browse'}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
      </div>

      {error && (
        <p className="mb-3 m-0 border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <textarea
        value={text}
        onChange={(e) => {
          setPdfName(null)
          onTextChange(e.target.value)
        }}
        rows={8}
        placeholder="Paste document text here…"
        className="w-full resize-y border border-[var(--line)] bg-white px-3 py-2 font-mono text-sm leading-relaxed text-[var(--ink)] outline-none focus:border-[var(--accent)]"
      />
    </section>
  )
}
