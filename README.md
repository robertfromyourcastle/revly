# 🏎️ Revly

**Revle**: a Wordle-style game where you listen to a car engine and guess how many cylinders it has.

🔗 **Play it live: [revly.win](https://revly.win)**

<!-- Add a screenshot or GIF here. A 10-second gameplay GIF is the single biggest upgrade to this README. -->
![Revly gameplay](frontend/src/assets/gameplay.gif)

---

## What is it?

You hear a short engine clip and pick one of seven configurations: **I3, I4, I5, I6, V6, V8, V10**. The server checks your answer and reveals the truth.

| Mode | How it works |
| --- | --- |
| **Revle (daily)** | One clip per day, the same for every player. One shot, no retries. |
| **Five Rounds** | Five random clips. Post your score to a public leaderboard. |

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, React Router, React Compiler, plain CSS |
| Backend | Java, Spring Boot (Web MVC), Spring Data JPA / Hibernate |
| Database | PostgreSQL on Supabase (via connection pooler) |
| Audio storage | Supabase Storage (private bucket) |
| Deployment | Render (static site and Dockerized web service), custom domain via Cloudflare |

## Architecture

```
React SPA (Vite) ──REST/JSON──▶ Spring Boot API ──JPA──▶ PostgreSQL (Supabase)
        ▲                              │
        │                              └─ service-role key ─▶ Supabase Storage
        └──────── audio bytes streamed through the API ◀──── (private bucket)
```

The backend follows a layered structure: `Controller → Service → Repository → Entity`, with separate request/response DTOs. The browser never talks to the storage layer directly.

## Engineering highlights

- **The answer can't be read from the browser.** A game that gives away its answer isn't much of a game, so I closed every leak I could find:
  - `ClipResponseDTO` has no engine-type field. The correct answer only appears in the response to a guess, which is validated server-side.
  - **Audio goes through a backend proxy.** Originally the browser fetched clips straight from storage, so the filename (`i3_01.mp3`) was visible in the DevTools Network tab. Now the browser only requests `/api/clips/{id}/audio`; the backend fetches the file from a **private** Supabase bucket using a server-side key and streams it back with no filename header. The Network tab shows an anonymous ID.
- **Resilient error handling.** If storage fails or returns an empty file, the API answers `502 Bad Gateway` with a generic message and logs the real cause server-side, so no storage details reach the client. Unknown clip IDs return a clean `404` in both the audio and guess endpoints, through one shared lookup helper.
- **Deterministic daily clip without a scheduler.** The clip order is a seeded shuffle, built once at startup and stored as an immutable list. Today's clip is `epochDay % clipCount`, so every player gets the same one with no cron job and no extra database table. The shuffle seed is versioned so changes to the clip pool are deliberate.
- **Stable leaderboard ranking.** Ranks are computed with a JPQL query ordering by score, then `playedAt`, then `id`. Ties are resolved deterministically, and the "Show Your Place" feature jumps straight to the right page.
- **Daily-play lock.** The one-attempt-per-day rule is derived from a stored local date (single source of truth, not a separate boolean), with safe fallbacks if `localStorage` or the Temporal API is unavailable.
- **Secrets hygiene.** The Supabase service key and DB credentials live in a git-ignored `application.properties` locally and in environment variables in production. A sanitized `application.properties.example` is committed. The CORS origin is environment-driven.
- **Containerized backend.** Multi-stage Dockerfile (JDK build → JRE runtime) via the Maven wrapper.
- **In-app bug reporting.** A report button on every page posts to `/api/report` and stores messages in the database.
- **Keep-alive for free-tier hosting.** A scheduled Google Apps Script pings a real DB-backed endpoint so neither Render nor Supabase goes to sleep.

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/clips/revle` | Today's daily clip |
| GET | `/api/clips/five-rounds` | A random clip |
| GET | `/api/clips/random?count=5` | Several random clips |
| GET | `/api/clips/{id}/audio` | Audio bytes, proxied from private storage |
| POST | `/api/clips/{id}/guess` | Submit a guess, get correct/incorrect and the actual engine |
| GET | `/api/leaderboard?gameMode=&page=&size=` | Paginated leaderboard |
| POST | `/api/leaderboard` | Submit a score |
| GET | `/api/leaderboard/user-rank` | Rank of an entry or player |
| POST | `/api/report` | Submit a bug report |

## Project structure

```
revly/
├── backend/    # Spring Boot API (controller / service / repository / entity / DTO)
└── frontend/   # React + Vite SPA
```

## Running locally

**Prerequisites:** JDK 26, Node.js 20.19+ (or 22.12+), a PostgreSQL database and a Supabase project with a private Storage bucket containing the audio clips.

**Backend**

```bash
cd backend
cp src/main/resources/application.properties.example src/main/resources/application.properties
# fill in the datasource, Supabase base URL, service-role key and bucket name
./mvnw spring-boot:run
```

**Frontend**

```bash
cd frontend
cp example-env-local .env.local
# set VITE_API_BASE_URL=http://localhost:8080
npm install
npm run dev
```

## What I learned

- Designing a REST API where the server, not the client, is the source of truth.
- Using DTOs as a security boundary, not just a mapping convenience.
- Hunting down information leaks in a client-visible system, and fixing the root cause (an audio proxy and a private bucket) rather than hiding the symptom.
- Handling failures of a downstream service gracefully: choosing the right status code, logging internally and keeping error messages generic.
- Vite env vars are baked in at build time, so production URLs must be set during the build.
- Deploying a split frontend/backend setup, including CORS, Docker, connection-pool limits and free-tier constraints.

## Roadmap

- Loudness normalization for audio clips
- Loading and warm-up state for cold backend starts
- Browser caching of audio responses
- More game modes (`gameMode` is already modeled for extensibility)

## Author

**robertfromyourcastle** · Full-stack developer student at Codecool Budapest
<!-- 🔗 LinkedIn · GitHub · Portfolio -->