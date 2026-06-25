# 3D Interactive Knowledge Website — Spec

## Overview

A 3D interactive website for the AI Foundations knowledge base (95 HTML lessons). Users explore concepts in a 3D knowledge graph, view interactive lesson content, and get AI-guided navigation.

## Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 14 (App Router) | SSG for lesson pages, dynamic routes, React ecosystem |
| 3D Engine 1 | React Three Fiber + Three.js | 3D knowledge graph (react-force-graph-3d, d3-force layout) |
| 3D Engine 2 | Babylon.js (react-babylonjs) | Interactive lesson 3D scenes (inspector, animation system) |
| 2D UI | Tailwind CSS + shadcn/ui | Clean, minimal overlay UI |
| State | Zustand | Lightweight, works with both R3F and Babylon |
| AI | OpenAI embeddings + pgvector / local JSON | Vector search over 95 lessons for AI guide |
| Hosting | Vercel (or static export) | Zero-config Next.js deployment |

## Routes

| Route | Page | 3D Engine |
|-------|------|-----------|
| `/` | Landing page with navigation | None |
| `/graph` | Full-screen 3D knowledge graph | **R3F** — force-directed graph, fly controls |
| `/lessons/[id]` | Lesson viewer with interactive 3D diagram | **Babylon.js** scene + lesson text panel |
| `/explore` | AI-guided mode — chat + flying camera in graph | **R3F** graph with camera animations driven by LLM |
| `/lessons` | Simple list view (fallback) | None |

## Component Architecture

```
layout.tsx — app shell (nav, footer)
├── /graph
│   └── KnowledgeGraph.client.tsx
│       ├── <Canvas> (R3F)
│       │   ├── ForceGraph3D (nodes + edges)
│       │   ├── CameraController (OrbitControls + auto-fly)
│       │   └── NodeLabels (HTML overlays via drei Text)
│       └── GraphSidebar.tsx — node info panel
│
├── /lessons/[id]
│   ├── LessonText.tsx — renders existing HTML lesson
│   └── Lesson3DViewer.client.tsx
│       ├── <Canvas> (react-babylonjs)
│       │   ├── Scene (specific to lesson type)
│       │   └── Inspector (dev mode)
│       └── SceneSelector.ts — which 3D viz to show per lesson
│
├── /explore
│   └── Explore.client.tsx
│       ├── AIChatPanel.tsx — chat input + message history
│       ├── <Canvas> (R3F)
│       │   ├── ForceGraph3D (same graph, camera controlled by AI)
│       │   └── CameraPath (animates between nodes)
│       └── SearchResults.tsx — highlighted nodes
│
└── components/shared/
    ├── ThreeCanvas.tsx — R3F canvas wrapper
    ├── BabylonCanvas.tsx — react-babylonjs canvas wrapper
    └── topics.json — parsed lesson data (auto-generated)
```

## Data Pipeline

```
Build Step (scripts/generate-topics.js):
  1. Crawl lessons/**/*.html
  2. Parse <h1>, <h2>, <p> first lines
  3. Generate embeddings via OpenAI API (text-embedding-3-small)
  4. Build adjacency: same-directory + cross-reference links → edges
  5. Output:
     - public/data/topics.json (nodes + edges for graph)
     - public/data/embeddings.json (vectors for AI search)

  topics.json format:
  {
    nodes: [{ id, title, path, topic, description, embedding }],
    edges: [{ source, target, label }]
  }
```

## Phase 1 — Knowledge Graph (R3F only)

**Goal:** Get a working 3D site in one session. No Babylon, no AI yet.

Files to create:
- `next.config.js` — static export or Vercel
- `app/layout.tsx` — basic shell
- `app/page.tsx` — landing
- `app/graph/page.tsx` — knowledge graph page
- `components/knowledge-graph.tsx` — R3F force-directed graph
- `scripts/generate-topics.mjs` — parses lessons into topics.json
- `tailwind.config.ts`, `postcss.config.js`

The graph renders 95 nodes (one per lesson) with force-directed layout. Click a node → opens the existing HTML lesson in a side panel or new tab.

## Phase 2 — Babylon Lesson Viewer

**Goal:** Interactive 3D diagrams inside specific lessons (transformer, neuron, attention, etc.)

- `components/lesson-3d-viewer.tsx` — Babylon canvas with scene switching
- `scenes/neuron-scene.ts` — 3D neuron with clickable dendrites
- `scenes/transformer-scene.ts` — 3D transformer block, rotatable
- `scenes/attention-scene.ts` — animated attention patterns
- `app/lessons/[id]/page.tsx` — MDX or raw HTML renderer + 3D sidecar

Phased: start with 3-5 key lessons (foundations/01-the-neuron, modern-architecture/03-the-transformer, etc.)

## Phase 3 — AI Guide

- AI chat panel that takes user questions
- Embeds the question, searches embeddings.json via cosine similarity
- Returns top-3 relevant lessons + flies the camera to those nodes in the graph
- Optional: streaming LLM response that contextualizes the results

## Implementation Order (Flat)

1. Scaffold Next.js project
2. Write `generate-topics.mjs` — parse 95 lessons into topics.json
3. Build `KnowledgeGraph` component — 3D graph with clickable nodes
4. Wire `/graph` route
5. Build `/lessons/[id]` route — read lesson HTML, show content
6. Build Phase 2 Babylon scenes (3-5 key lessons)
7. Build Phase 3 AI guide
8. Polish transitions, loading states, mobile fallback

## Key Decisions

- **Separate canvases** — R3F and Babylon never share a WebGL context. Different `<div>` elements, toggled by route.
- **Static site first** — Next.js SSG, no server needed for MVP. AI guide can use client-side vectors + OpenAI API.
- **No database** — a `topics.json` and `embeddings.json` are sufficient until scale demands one.
- **Existing lessons preserved** — original HTML lessons stay unmodified. The 3D site overlays them. You can still open `lessons/index.html` directly.
- **Mobile** — 3D graph gets a 2D fallback (simple list on mobile).
