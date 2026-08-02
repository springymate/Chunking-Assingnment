import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .chunking import split_recursive, split_simple
from .models import ChunkMethod, ChunkRequest, ChunkResponse, MethodResult
from .stats import compute_stats

app = FastAPI(title="Chunking Visualizer API", version="1.0.0")

_DEFAULT_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# Comma-separated list, e.g. "https://chunking-assignment.vercel.app"
_extra = [o.strip() for o in os.getenv("CORS_ORIGINS", "").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=[*_DEFAULT_ORIGINS, *_extra],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root() -> dict[str, str]:
    return {"service": "Chunking Visualizer API", "health": "/api/health"}


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/chunk", response_model=ChunkResponse)
def chunk_text(body: ChunkRequest) -> ChunkResponse:
    try:
        results: list[MethodResult] = []

        if body.method == ChunkMethod.simple:
            simple_chunks = split_simple(body.text, body.chunk_size, body.chunk_overlap)
            results.append(
                MethodResult(
                    method="simple",
                    chunks=simple_chunks,
                    stats=compute_stats(simple_chunks),
                )
            )

        elif body.method == ChunkMethod.recursive:
            # Recursive chunking does not use overlap.
            recursive_chunks = split_recursive(
                body.text,
                body.chunk_size,
                0,
                body.separators,
            )
            results.append(
                MethodResult(
                    method="recursive",
                    chunks=recursive_chunks,
                    stats=compute_stats(recursive_chunks),
                )
            )

        return ChunkResponse(results=results)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail=f"Chunking failed: {exc}") from exc
