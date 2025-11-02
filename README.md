
# Memepedia — AI‑Controlled Meme Encyclopedia

**Memepedia** is a Wikipedia‑style, community‑editable encyclopedia of memes — AI‑assisted for drafting entries, tagging, sourcing, and search.

## What’s inside
- **Next.js 14 (App Router)** + **Tailwind** + **shadcn/ui** for a clean, Wikipedia‑like UX.
- **Prisma + Postgres + pgvector** for data + semantic search.
- **AI pipelines (OpenAI)** for:
  - Drafting pages from links or raw text
  - Auto‑tagging + related‑meme suggestions
  - Content moderation
- **Ingestion script** to crawl a meme page (e.g., a KYM/Reddit/Twitter link) and auto‑draft.
- **RAG‑style search** using pgvector cosine similarity.
- **Revision history** + roles (reader, editor, moderator, admin).

## Quickstart

### 0) Requirements
- Node 18+
- Docker & Docker Compose
- An OpenAI API key

### 1) Clone & install
```bash
npm i
```

### 2) Configure environment
Copy `.env.example` to `.env.local` and fill values.
```bash
cp .env.example .env.local
```

### 3) Start database (Postgres + pgvector)
```bash
docker compose up -d
```

### 4) Init DB
```bash
npx prisma migrate dev
npx prisma db seed
```

### 5) Run the app
```bash
npm run dev
```

### 6) Try AI ingestion
Provide a URL to crawl and draft:
```bash
npm run ingest -- "https://example.com/some-meme-origin"
```

## Project structure
```
apps/web            # Next.js app
prisma/             # Prisma schema + migrations + seed
scripts/            # ingestion + utility
docker-compose.yml  # Postgres + pgvector
```

## Security notes
- Simple auth scaffolding only; integrate your provider (Clerk/Auth.js) for prod.
- All AI calls are server-side and rate-limited via middleware.
- Moderation runs before publishing; flagged drafts require moderator approval.

## License
MIT
