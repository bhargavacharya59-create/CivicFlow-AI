# CivicFlow AI — Backend

Node.js/Express backend for the CivicFlow AI civic management platform.

## Stack
- **Runtime**: Node.js
- **Framework**: Express
- **Language**: TypeScript
- **Auth**: Firebase Admin SDK
- **Database**: TBD (Firestore / PostgreSQL)
- **AI**: OpenAI / LangChain

## Getting Started

```bash
npm install
npm run dev
```

Server runs on [http://localhost:5000](http://localhost:5000) by default.

## Project Structure

| Folder | Purpose |
|---|---|
| `src/controllers/` | Route handler functions |
| `src/routes/` | Express router definitions |
| `src/middleware/` | Auth, error handling, validation middleware |
| `src/models/` | Data models and schemas |
| `src/services/` | Business logic layer |
| `src/config/` | App configuration and environment setup |
| `src/ai/` | AI/ML integration modules |
| `src/firebase/` | Firebase Admin SDK setup |
| `src/workflows/` | Automated workflow orchestration |
| `src/utils/` | Pure utility functions |
| `src/types/` | TypeScript type definitions |
