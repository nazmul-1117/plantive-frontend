# Plantive Frontend

Frontend web application for **Plantive — Your Smart Gardening Tool**, built with React, TypeScript, Vite, Tailwind CSS v4, and shadcn/ui. It is designed to connect incrementally to the Plantive FastAPI backend.

## Tech Stack

- **Framework:** React + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **UI Primitives:** shadcn/ui (Base UI / Vega preset)
- **Icons:** Lucide React
- **Routing:** React Router (`react-router-dom`)
- **Planned API Layer:** Axios + TanStack Query

## Project Structure

```text
plantive-frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── ui/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   ├── admin/
│   │   └── user/
│   ├── routes/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── components.json
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
└── vite.config.ts

```

## Prerequisites

* **Node.js** (LTS recommended) and `npm`
* **Git**

## Getting Started

1. **Install dependencies**
```bash
npm install

```


2. **Configure environment variables**
Create a local `.env` file from `.env.example` (do not commit `.env`):
```bash
VITE_API_BASE_URL=http://localhost:8000

```


3. **Start the development server**
```bash
npm run dev

```


Open the local `http://localhost:5173` URL printed in the terminal.

## Verification & Build

```bash
npx tsc -p tsconfig.app.json --noEmit
npm run build
npm run lint

```

## Current Status & Notes

* **Landing page (`HomePage`):** Botanical UI, responsive navigation, feature cards, and auth CTAs.
* **Gardens page (`GardensPage`):** Create and edit garden modal flow with local demo persistence under `localStorage` (`plantive-gardens-demo`). Replace this with Axios + TanStack Query once FastAPI garden endpoints are wired.
* **Backend contract:** Endpoints, schemas, and auth/token handling should match your FastAPI OpenAPI specification before replacing demo state.

## Adding UI Components

```bash
npx shadcn@latest add <component-name>

```

### Quick check before committing
* Update the **Project Structure** tree if any of your folders (`layouts/`, `services/`, `routes/`) are not created yet.
* Add your actual FastAPI base URL and auth notes once you start Phase 5 integration.

<FollowUp label="Want me to add a short Backend Integration checklist section to README.md?" query="Add a Backend Integration checklist section to README.md covering FastAPI CORS, JWT auth, and TanStack Query."/>
