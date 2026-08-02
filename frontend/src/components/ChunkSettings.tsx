import {
  displaySeparator,
  parseSeparatorInput,
  type ChunkMethod,
} from '../types'

interface ChunkSettingsProps {
  method: ChunkMethod
  chunkSize: number
  chunkOverlap: number
  separators: string[]
  onMethodChange: (m: ChunkMethod) => void
  onChunkSizeChange: (n: number) => void
  onChunkOverlapChange: (n: number) => void
  onSeparatorsChange: (s: string[]) => void
}

const METHODS: { value: ChunkMethod; label: string; hint: string }[] = [
  { value: 'simple', label: 'Simple', hint: 'Fixed-size CharacterTextSplitter' },
  { value: 'recursive', label: 'Recursive', hint: 'Respects paragraph → sentence → word' },
]

export function ChunkSettings({
  method,
  chunkSize,
  chunkOverlap,
  separators,
  onMethodChange,
  onChunkSizeChange,
  onChunkOverlapChange,
  onSeparatorsChange,
}: ChunkSettingsProps) {
  const showSeparators = method === 'recursive'
  const showOverlap = method === 'simple'
  const overlapInvalid = showOverlap && chunkOverlap >= chunkSize

  function updateSeparator(index: number, raw: string) {
    const next = [...separators]
    next[index] = parseSeparatorInput(raw)
    onSeparatorsChange(next)
  }

  function removeSeparator(index: number) {
    onSeparatorsChange(separators.filter((_, i) => i !== index))
  }

  function addSeparator() {
    onSeparatorsChange([...separators, ''])
  }

  return (
    <section className="border border-[var(--line)] bg-[var(--panel)] p-4">
      <h2 className="m-0 mb-3 text-lg font-semibold text-[var(--ink)]">Settings</h2>

      <fieldset className="mb-4 border-0 p-0">
        <legend className="mb-2 text-sm font-medium text-[var(--ink)]">
          Chunking Method
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {METHODS.map((m) => (
            <label
              key={m.value}
              className={`flex cursor-pointer flex-col border px-3 py-2 ${
                method === m.value
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--line)]'
              }`}
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="radio"
                  name="method"
                  value={m.value}
                  checked={method === m.value}
                  onChange={() => onMethodChange(m.value)}
                  className="accent-[var(--accent)]"
                />
                {m.label}
              </span>
              <span className="mt-1 pl-5 text-xs text-[var(--muted)]">{m.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`grid gap-4 ${showOverlap ? 'sm:grid-cols-2' : ''}`}>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Chunk Size</span>
          <input
            type="number"
            min={1}
            value={chunkSize}
            onChange={(e) => onChunkSizeChange(Number(e.target.value) || 1)}
            className="w-full border border-[var(--line)] px-3 py-2 font-mono text-sm outline-none focus:border-[var(--accent)]"
          />
        </label>
        {showOverlap && (
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Chunk Overlap</span>
            <input
              type="number"
              min={0}
              value={chunkOverlap}
              onChange={(e) => onChunkOverlapChange(Number(e.target.value) || 0)}
              className="w-full border border-[var(--line)] px-3 py-2 font-mono text-sm outline-none focus:border-[var(--accent)]"
            />
            {overlapInvalid && (
              <span className="mt-1 block text-xs text-[var(--warn)]">
                Overlap must be less than chunk size
              </span>
            )}
          </label>
        )}
      </div>

      {showSeparators && (
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium">Recursive Separators</span>
            <button
              type="button"
              onClick={addSeparator}
              className="border border-[var(--line)] px-2 py-1 text-xs font-medium hover:bg-[var(--paper)]"
            >
              + Add
            </button>
          </div>
          <p className="mb-2 m-0 text-xs text-[var(--muted)]">
            Tried in order: paragraphs → lines → sentences → words → characters. Use{' '}
            <code className="bg-[var(--paper)] px-1">\n</code> for newlines.
          </p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {separators.map((sep, i) => (
              <li key={i} className="flex gap-2">
                <input
                  value={displaySeparator(sep)}
                  onChange={(e) => updateSeparator(i, e.target.value)}
                  className="flex-1 border border-[var(--line)] px-3 py-1.5 font-mono text-sm outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="button"
                  onClick={() => removeSeparator(i)}
                  className="border border-[var(--line)] px-2 text-xs text-[var(--muted)] hover:text-red-600"
                  aria-label="Remove separator"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
