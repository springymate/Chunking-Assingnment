from .models import ChunkItem, ChunkStats


def compute_stats(chunks: list[ChunkItem]) -> ChunkStats:
    if not chunks:
        return ChunkStats(count=0, avg_size=0.0, min_size=0, max_size=0)

    lengths = [c.length for c in chunks]
    return ChunkStats(
        count=len(lengths),
        avg_size=round(sum(lengths) / len(lengths), 2),
        min_size=min(lengths),
        max_size=max(lengths),
    )
