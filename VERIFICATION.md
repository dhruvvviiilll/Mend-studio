# Verification note

Verified on 17 December 2026 with Node.js 24.21.0 and headless Chromium. Tests use fictional contacts. The recording uses an isolated temporary database and leaves the working database unchanged.

## Reproduce

Follow the README setup, then run:

```sh
npm test
npx playwright install chromium
npm run test:e2e
npx tsc --noEmit
npm run build
```

To save machine-readable results and transcripts, run `node tests/verify.mjs`. Its outputs go to `deliverables/verification/`.

## Recorded results

| Check            | Result      | Transcript                       |
| ---------------- | ----------- | -------------------------------- |
| Server suite     | 4 passed    | `verification/server-tests.txt`  |
| Chromium suite   | 10 passed   | `verification/browser-tests.txt` |
| TypeScript       | Exit code 0 | `verification/typecheck.txt`     |
| Production build | Exit code 0 | `verification/build.txt`         |

These transcript paths are relative to the submission bundle. In the working source, they are under `deliverables/`. `verification/results.json` records commands, exit codes, runtime version and run timestamp. The build reports third-party Zod comment-annotation warnings and completes successfully.

## Extracted-archive smoke check

The source archive was extracted into a fresh temporary directory. Cached dependency installation using `npm ci --offline`, both database commands, and the production build all completed successfully. No pre-existing node_modules or database was copied into that directory. The standard network-enabled installation command remains `npm ci`.

## Two simultaneous requests for one appointment

**Automated through real HTTP requests and SQLite.**

`tests/booking.test.ts` launches two independent Node server processes against the same initially empty temporary database. Both start concurrently, exercising schema setup and seed synchronization. The test reads one available appointment and issues two booking requests in parallel using `Promise.all`, with different idempotency keys.

The assertions require sorted HTTP statuses **[201, 409]**. The database partial unique index permits only one confirmed booking per appointment. The broader integrity case also uses different service choices to verify the shared-technician rule.

Startup-failure coverage deliberately crashes a worker and leaves another unresponsive. Both readiness promises reject within a deadline, and cleanup terminates the processes. Tests cannot silently hang waiting for readiness.

An earlier intermittent startup lock was fixed by setting the busy timeout before WAL initialization, using bounded lock recovery, and moving the seed check inside its transaction. After that fix, the independent-process case passed ten consecutive additional runs. The included transcript records the final full-suite run.

## Retried submission and lost response

**Automated at both server and browser levels.**

The server integrity case submits a successful booking again with its original key and payload. It asserts status **200** and exact equality of the booking and private token. A changed payload with that successful key must return **409**.

The Chromium lost-response scenario forwards the first submission to the real server, lets it commit, then aborts the response before the customer receives it. The customer retries. The test asserts that both outgoing requests use the **same idempotency key**, the returned **booking ID remains unchanged**, and confirmation becomes visible. The fictional booking is cancelled during cleanup.

The client retains a key for an unchanged in-memory attempt and creates a new key when the payload changes. The button is disabled while submission is pending. Reloading the unconfirmed form starts a new in-memory attempt.

## Persistence and cancellation

**Automated with actual process termination and restart.**

A server test creates a booking, stops the server process, starts a new process with the same database, and retrieves the confirmed state using its private token. It cancels, restarts again, retrieves the cancelled state, and checks that the appointment is available.

The integrity case also verifies repeated cancellation and a new booking using the released appointment. Restart tests cover server processes, not a full operating-system reboot.

## Browser and UI coverage

The ten Chromium scenarios cover:

- Phone-width booking, private-link reload and cancellation.
- A competing booking that preserves both contact fields during recovery.
- Clearing the selected time when the date changes.
- Removing stale appointments when refresh fails.
- Invalid contact details followed by corrections that clear error markers.
- Lost-response retry with the same key and booking.
- Distinguishing a pending availability refresh from an empty result.
- Progress-label bounds at 320px.
- Dialog centering, initial focus, Escape dismissal and footer placement at 390px and 1920px.

The two dialog-layout cases use fictional response fixtures. The customer-flow cases use the real application server except for deliberate failure injection. This distinction prevents fixture-backed layout checks from being mistaken for server verification.

Rendered desktop and phone screenshots have been visually inspected. A separate keyboard script checks radio selection and reduced-motion styling. These are targeted checks, not a complete accessibility audit.

## Screen recording

`mend-demo.mp4` is a **57-second, 390×844** capture of the production build. It has no Agentation overlay and uses only Alex Example, Sam Example and example.com addresses.

Approximate sequence:

| Time          | Demonstration                                                          |
| ------------- | ---------------------------------------------------------------------- |
| 0–8 seconds   | Service choice, fees and appointment availability before contact entry |
| 8–12 seconds  | Review and fictional contact details                                   |
| 12–20 seconds | Another customer books the selected time; conflict recovery appears    |
| 20–24 seconds | Alternative time selected with both contact fields retained            |
| 24–33 seconds | Explicit confirmation and next step                                    |
| 33–45 seconds | Leave the booking and reopen its saved private link                    |
| 45–49 seconds | Centred cancellation dialog                                            |
| 49–57 seconds | Cancelled state remains after reload                                   |

The recording script asserts expected states during capture. Sampled video frames were visually inspected. `demo-scenes.json` contains recorded scene timings. No live email, payment or external calendar is involved.

## Manual checks and limitations

**Still outstanding** — physical-device touch checks, exhaustive screen-reader testing and a cross-browser matrix. Chromium viewport checks do not establish full accessibility conformance or low-end-device performance.

The local demonstration has no account verification, token expiry, link revocation, delivery integration or production abuse controls. Anyone possessing a private link can view or cancel its booking, as stated in the UI and README.

Observed effort counts are three stages, two contact fields, zero personal fields before availability and zero fields requiring re-entry during tested conflict recovery. No completion-time, conversion or staff-time improvement has been measured. Reminder automation and broader operational controls are proposed improvements.
