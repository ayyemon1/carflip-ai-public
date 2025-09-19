# Server
Simple Express proxy that keeps your Gemini API key on the server side.

## Setup
```bash
cp .env.example .env
# paste your key
npm install
npm run dev
```

## Routes
- `GET /api/health` -> `{ ok: true }`
- `POST /api/generate` -> `{ text }`, body: `{ task: string, data: object }`

Tasks supported:
- `price-and-copy`
- `lead-reply`
- `condition-checklist`
- `spanish-copy`
- `image-captions`
