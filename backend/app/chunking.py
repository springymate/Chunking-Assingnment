from langchain_text_splitters import CharacterTextSplitter, RecursiveCharacterTextSplitter

from .models import ChunkItem, DEFAULT_SEPARATORS


def _locate_chunks(text: str, pieces: list[str]) -> list[ChunkItem]:
    """Map split pieces back to character offsets in the source text."""
    chunks: list[ChunkItem] = []
    search_from = 0

    for index, piece in enumerate(pieces):
        if not piece:
            chunks.append(
                ChunkItem(id=index + 1, text=piece, start=search_from, end=search_from, length=0)
            )
            continue

        pos = text.find(piece, search_from)
        if pos == -1:
            # Overlap / separator trimming can prevent an exact match; fall back
            # to a sequential scan from the previous end.
            pos = text.find(piece)
            if pos == -1:
                pos = search_from

        start = pos
        end = pos + len(piece)
        chunks.append(
            ChunkItem(id=index + 1, text=piece, start=start, end=end, length=len(piece))
        )
        # Advance past the non-overlapping portion so the next search can find
        # the overlapping suffix of the previous chunk.
        search_from = max(start + 1, end - (end - start) // 2) if end > start else end

    return chunks


def split_simple(text: str, chunk_size: int, chunk_overlap: int) -> list[ChunkItem]:
    splitter = CharacterTextSplitter(
        separator="",
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        length_function=len,
        is_separator_regex=False,
    )
    pieces = splitter.split_text(text)
    return _locate_chunks(text, pieces)


def split_recursive(
    text: str,
    chunk_size: int,
    chunk_overlap: int,
    separators: list[str] | None = None,
) -> list[ChunkItem]:
    seps = separators if separators is not None else list(DEFAULT_SEPARATORS)
    splitter = RecursiveCharacterTextSplitter(
        separators=seps,
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        length_function=len,
        is_separator_regex=False,
    )
    pieces = splitter.split_text(text)
    return _locate_chunks(text, pieces)
