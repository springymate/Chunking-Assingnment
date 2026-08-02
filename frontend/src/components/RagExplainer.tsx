export function RagExplainer() {
  const steps = [
    {
      title: '1. Extract',
      body: 'PDF or pasted text becomes a flat string. Layout noise (headers, columns) can still leak into chunks.',
    },
    {
      title: '2. Chunk',
      body: 'Simple splits by character count. Recursive walks separators so paragraphs and sentences stay together when possible.',
    },
    {
      title: '3. Embed',
      body: 'Each chunk becomes a vector. Cleaner semantic boundaries → embeddings that better match natural questions.',
    },
    {
      title: '4. Retrieve',
      body: 'At query time, similar chunks are ranked. For simple chunking, overlap reduces cut-off mid-thought; size trades precision vs context.',
    },
  ]

  return (
    <section className="border border-[var(--line)] bg-[var(--panel)] p-4">
      <h2 className="m-0 mb-2 text-lg font-semibold">How this feeds RAG</h2>
      <p className="m-0 mb-3 text-sm text-[var(--muted)]">
        This app stops at chunking (no real embeddings). In a retrieval pipeline the
        same chunks would be embedded and searched — recursive chunking usually
        preserves meaning better than fixed-size cuts.
      </p>
      <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.title} className="border border-[var(--line)] bg-[var(--paper)] p-3">
            <p className="m-0 text-sm font-medium text-[var(--ink)]">{step.title}</p>
            <p className="m-0 mt-1 text-xs leading-relaxed text-[var(--muted)]">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
