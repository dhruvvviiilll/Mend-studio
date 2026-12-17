# Mend Studio

A fictional repair-booking assessment built with React, TypeScript, Vite, Tailwind CSS, Express and persistent SQLite.

Customers compare services, see availability before entering contact details, book, reopen a private link and cancel a future appointment.

| Service          | Diagnostic fee | Duration   |
| ---------------- | -------------- | ---------- |
| Phone diagnosis  | ₹299           | 30 minutes |
| Laptop diagnosis | ₹499           | 30 minutes |

Fees cover diagnosis. Repairs require a separate quote and approval. No payment is collected.

## Setup, seed and run

Requires **Node.js 24.21+** and npm. No database server or infrastructure account is needed. Run from the project root using a POSIX shell.

```sh
npm ci
cp .env.example .env
node -e 'const fs=require("node:fs");const secret=require("node:crypto").randomBytes(32).toString("hex");fs.writeFileSync(".env",fs.readFileSync(".env","utf8").replace(/^TOKEN_SECRET=.*$/m,"TOKEN_SECRET="+secret))'
npm run db:setup
npm run db:seed
npm run dev
```

Open **http://localhost:5173**. Copy the example and generate the secret only on first setup. Preserve the existing database and secret for subsequent runs.

| Variable        | Setting                                                       |
| --------------- | ------------------------------------------------------------- |
| `TOKEN_SECRET`  | Required 32 random bytes encoded as 64 hexadecimal characters |
| `DATABASE_PATH` | Defaults to `data/mend.sqlite`                                |
| `PORT`          | Defaults to `3001`; the development proxy expects this port   |

Both database commands initialize and seed safely. The first setup creates six appointments at **10 AM and 3 PM on the next three calendar dates**, starting tomorrow in **Asia/Kolkata**. Repeated runs preserve existing data. To obtain fresh dates after appointments expire, use a new database path.

For a local production preview, stop the development server first.

```sh
npm run build
npm start
```

Open **http://localhost:3001**. Use fictional contact details such as Alex Example and alex@example.com.

## Three product and design decisions

1. **Explain the choice before collecting details.** Service descriptions show fixed fees and duration. Appointment availability appears before name and email.
2. **Make the commitment explicit.** The summary and contact-step review show the chosen service, time and fee. Confirmation states the status, next step and how to preserve the private link.
3. **Recover without repeating work.** Slot conflicts retain contact input and offer alternatives. Retries reuse the booking attempt. Copy-link feedback confirms that the management link has been saved to the clipboard.

The visual direction combines blue accents, neutral surfaces, locally bundled Geist and original CSS device illustrations. Tailwind utilities handle display styling, with CSS retained for global defaults, artwork and keyframes. Loading, empty, validation, conflict, error, confirmed and cancelled states are included. Controls have labels, focus indicators and field-linked errors. The dialog supports keyboard focus and Escape. Motion respects reduced-motion preferences.

## Effort reduction and measurement

| Original effort                        | Implemented improvement                                    | Evaluation                                                               |
| -------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| Unexplained services                   | Descriptions, fees and duration together                   | Service-choice changes and questions during usability sessions           |
| Contact entry before availability      | Availability first, retained input after conflicts         | Fields entered before availability and fields re-entered during recovery |
| Vague confirmation and staff follow-up | Explicit status, next steps and private booking management | Booking-related support contacts per completed appointment               |

Observed interface counts are **three stages**, **two contact fields**, **zero personal fields before availability**, and **zero contact fields re-entered after a conflict**. Browser tests verify input retention.

A proposed automation is a scheduled job preparing reminders for future confirmed bookings. Delivery is outside the implemented scope. Faster completion, fewer missed visits and reduced staff intervention are hypotheses requiring measurement.

## Architecture and rules

React booking state is separated from step displays and confirmation. Express handles requests, shared Zod validation enforces input rules, and the booking module owns transactions. A security module handles private tokens. Node SQLite provides persistence with WAL and bounded startup-lock handling.

| Data          | Stored information                                                                             |
| ------------- | ---------------------------------------------------------------------------------------------- |
| Appointments  | Unique ID and actual UTC start                                                                 |
| Bookings      | Appointment and service references, contact details, status, token hash and creation timestamp |
| Retry records | Idempotency key, normalized request fingerprint, booking reference and encrypted token         |

Service definitions and prices remain on the server. End times derive from the fixed 30-minute duration. `Intl.DateTimeFormat` displays shop-local dates and times.

| Method | Route                          | Access                                                                       |
| ------ | ------------------------------ | ---------------------------------------------------------------------------- |
| GET    | `/api/services`                | Public fixed service details                                                 |
| GET    | `/api/appointments`            | Public future available times                                                |
| POST   | `/api/bookings`                | Validated service ID, appointment ID, name and email, plus `Idempotency-Key` |
| GET    | `/api/bookings/private`        | Private bearer token                                                         |
| POST   | `/api/bookings/private/cancel` | Private bearer token                                                         |

Unexpected fields, including client-supplied prices, are rejected. Public responses contain no contact details. SQL values are bound parameters and application logs omit customer details and tokens.

### Concurrency and retries

One shared technician serves both services. A partial unique index permits one confirmed booking per appointment. `BEGIN IMMEDIATE` protects the availability check, booking insertion and retry record in one transaction. Two competing requests produce one success and one conflict.

Cancellation changes status transactionally and releases the appointment. Repeated cancellation remains cancelled. A confirmed appointment that has started cannot be cancelled online.

Each distinct submission receives a UUID idempotency key. An unchanged retry returns the same booking and private token. Reusing a successful key with different details returns a conflict. The client retains its key for network retries and generates a new one when details change. Successful retry records remain indefinitely. Form reloads start a new in-memory attempt.

### Private links

Links use `/booking#<token>` with 32 cryptographically random bytes generated by the server. The fragment stays out of HTTP URLs. The client sends it in an authorization header. SQLite stores a SHA-256 hash and an AES-256-GCM encrypted copy for retry replay.

**Anyone with the link can view personal details and cancel a future booking.** There is no identity check, expiry or revocation interface. No email is sent, so the customer must preserve the link. Keep `TOKEN_SECRET` unchanged for token recovery on retries. Existing token-hash lookup works independently of decryption.

## Tests and submission

```sh
npm test
npx playwright install chromium
npm run test:e2e
npx tsc --noEmit
npm run build
```

The suite contains **4 server cases and 10 Chromium scenarios**, covering concurrent requests, retry semantics, process restarts, validation, conflict recovery, availability states, narrow layouts and cancellation dialogs.

See [VERIFICATION.md](VERIFICATION.md) for exact procedures, results, limitations and transcript locations. Physical-device, exhaustive screen-reader and cross-browser testing remain outstanding.

The submission bundle contains this source, `package-lock.json`, `.env.example`, the README, verification note, automated transcripts and a phone-width MP4. Local secrets, customer databases, dependencies and caches are excluded.

To reproduce the evidence and recording after installing Chromium and FFmpeg:

```sh
node tests/verify.mjs
node --import tsx tests/record.mjs
ffmpeg -y -i deliverables/mend-demo.webm -c:v libx264 -pix_fmt yuv420p -movflags +faststart deliverables/mend-demo.mp4
```

The recording script starts its own temporary server and database with fictional contacts. It leaves the working database unchanged.

## Assumptions, limitations and future work

- “Next three days” means the next three calendar dates, starting tomorrow in shop time.
- Selecting a time creates no reservation. The server confirms availability during submission.
- Persistence requires retaining the local database on writable storage.
- The scope has one technician and no payments, notification delivery, admin panel, chat, reviews, maps, recurring calendar or account system.
- No deployment or paid infrastructure is required.

Proposed improvements include user research, broader accessibility and browser testing, backups, abuse protection and link revocation. These are future work.

## Assistance and libraries

OpenAI Codex materially assisted planning, implementation, original device artwork, refactoring, tests and documentation. Product choices include availability before contact entry, retained input, explicit confirmation, database-enforced exclusivity and private-link access.

Open-source libraries include React, Express, Zod, Tailwind CSS, Lucide, Geist, Playwright and the MIT-licensed Border Beam package. Agentation is a development-only review tool excluded from the production build. Soloheads, Vibrant Design and Transitions.dev informed the visual direction, and Libraries.dev supplied Border Beam. No proprietary application source is submitted.
