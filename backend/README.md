# Chunking Visualizer API

FastAPI backend that splits text with LangChain's `CharacterTextSplitter` (simple) and `RecursiveCharacterTextSplitter` (recursive).

## Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

## Run

```bash
source .venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

Docs: http://127.0.0.1:8000/docs

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Liveness |
| POST | `/api/chunk` | Split text |

### `POST /api/chunk` body

```json
{
  "text": "…",
  "method": "simple | recursive",
  "chunk_size": 500,
  "chunk_overlap": 100,
  "separators": ["\\n\\n", "\\n", ". ", " ", ""]
}
```

Notes:
- `chunk_overlap` applies to **simple** only. Recursive always uses overlap `0`.
- Returns one `MethodResult` with `chunks` (`id`, `text`, `start`, `end`, `length`) and `stats`.
