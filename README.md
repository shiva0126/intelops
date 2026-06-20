# IntelOps

Lightweight AI chat interface built with React, Vite, TypeScript, and the Google GenAI SDK.

## Overview

Despite the repository name, the current codebase is not a full threat-intelligence dashboard. The actual implementation in this checkout is a compact browser-based chat application that opens a Gemini chat session and streams model responses into a simple chat UI.

This README describes the code that is present today.

## What the app does

- initializes a Gemini chat session on load
- renders a chat-style interface for user and model messages
- streams model output progressively into the UI
- uses a small set of focused React components rather than a large application shell

## Tech stack

- React
- TypeScript
- Vite
- `@google/genai`

## Project structure

```text
intelops/
├── App.tsx                    # main chat application component
├── index.tsx                  # React entrypoint
├── index.html                 # root HTML shell
├── package.json               # frontend scripts and dependencies
├── types.ts                   # shared message types
├── vite.config.ts             # Vite configuration
├── services/
│   └── geminiService.ts       # Gemini session creation and API wiring
└── components/
    ├── Header.tsx             # top navigation/header
    ├── ChatHistory.tsx        # message list rendering
    ├── ChatInput.tsx          # prompt input and send flow
    ├── Message.tsx            # individual message rendering
    └── icons/                 # UI icon assets
```

## How it works

### Session startup

`App.tsx` creates a Gemini chat session at startup and seeds the UI with a default model greeting.

### Sending messages

When the user submits text:

1. a user message is appended locally
2. a placeholder model message is inserted
3. the Gemini response stream is consumed chunk by chunk
4. the placeholder message is updated live as tokens arrive

### Error handling

If the model call fails, the placeholder model message is replaced with a user-facing error message instead of leaving the UI in a partial state.

## Local development

### Prerequisites

- Node.js 20+ recommended
- npm
- whatever environment setup is required by `services/geminiService.ts` for Google GenAI access

### Install

```bash
npm install
```

### Run

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Scripts

Defined in `package.json`:

- `npm run dev`
- `npm run build`
- `npm run preview`

## Current status

This repository currently behaves like an AI chat frontend prototype rather than a complete threat-intelligence operations platform. If the product direction changes later, the README should be updated to match the new codebase rather than the repo name alone.

## Notes

- This documentation pass does not change functionality.
- The README intentionally describes the code that is actually present in the repository.
