# Chunking Visualizer

Web app to visualize **Simple** (fixed-size) and **Recursive** character chunking, with PDF upload, live parameters, stats, export, and a short RAG explainer.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React, TypeScript, Vite, Tailwind CSS, PDF.js |
| Backend | FastAPI, LangChain `CharacterTextSplitter` / `RecursiveCharacterTextSplitter` |

## Quick start

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 — the Vite dev server proxies `/api` to port 8000.

## Features

- Upload a PDF (text extracted in-browser with PDF.js) or paste text
- Choose **Simple** or **Recursive**
- Tune chunk size; overlap applies to **Simple** only (Recursive always uses overlap 0)
- Edit recursive separators when Recursive is selected
- Color-coded original text + chunk list with IDs and offsets
- Stats: count, average, min, max size
- Overlap visualization for Simple chunking
- Export chunks as JSON or CSV
- RAG pipeline explainer (extract → chunk → embed → retrieve)

## Learning outcomes

- Recursive chunking tends to preserve paragraph/sentence boundaries better than fixed-size cuts
- For simple chunking, size and overlap trade retrieval precision against context continuity
- PDF text extraction quality directly shapes the chunks a RAG system would embed

## Project layout

```
backend/app/     FastAPI + LangChain splitters
frontend/src/    React UI, PDF.js, visualization
```
