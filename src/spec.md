# Specification

## Summary
**Goal:** Build the core Cosmic Tutor single-page learning app for Solar System, Black Holes, and Stars using only the provided in-app content, with an offline “AI Tutor” Q&A, quizzes/flashcards, progress tracking, and a cohesive space/science theme (not blue/purple primary).

**Planned changes:**
- Create a single-page interface with three top-level sections/tabs: Solar System, Black Holes, and Stars, each rendering the provided content in a structured, readable layout.
- Add an “AI Tutor” chat-style Q&A that answers by matching/retrieving and summarizing relevant snippets from the built-in content only, with a clear fallback when no match is found.
- Implement per-topic interactive activities: Quiz mode (≥5 multiple-choice questions per topic, 4 options, immediate feedback, final score) and Flashcards (flip + next/previous).
- Add a Progress view and backend persistence for per-user quiz attempts (topic, score, timestamp) and optional flashcard completion counts; gracefully degrade when unauthenticated.
- Apply a consistent accessible visual theme across views (responsive layout; primary colors not blue/purple).
- Generate and include static assets (logo + hero/background) under `frontend/public/assets/generated` and reference them in the UI.

**User-visible outcome:** Users can browse three cosmic learning sections, ask questions in an offline AI-tutor chat, practice with quizzes and flashcards per topic, and view saved learning progress (when signed in), all within a cohesive themed UI featuring a logo and hero/background image.
