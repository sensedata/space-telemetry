# Changes

## 2026-12.002 - Improve Timestamp Workaround

### Change

- Instead of assuming the nearest year future or past (bad around end/start of year), we
  take the highest year not > 1 hour in the future.

## 2026-12.001 - Clear Advisories

### Change

- Bump Node from 26.10.0 to 26.15.1, in development and in the image.

### Fix

- Clear three critical advisories, all in build and development tooling and none in the
  running service:
  - Bump Vite past GHSA-p4f5-76q4-ffq7, remote code execution through a network-exposed
    development server.
  - Bump pnpm from 12.6.0 to 12.31.0 past GHSA-jg5c-8mvg-5wph, a path traversal that
    writes outside the store on install.
  - Bump cross-spawn past GHSA-ghv9-86vm-4v8m, command injection on Windows when spawning
    batch files.
- Bump ws to 8.23.4 past the five advisories in the running service, all high, each a
  denial of service open to a hostile upstream: GHSA-37g9-w4hg-h9qr, GHSA-rx28-c24h-x234,
  GHSA-w7p6-25gg-jppr, GHSA-8862-65x6-997w, and GHSA-25qv-j4h4-x525.
- Clear the remaining 28 advisories, 9 high, 16 medium, and 3 low, all in build and
  development tooling: undici, Vite, cross-spawn, fast-uri, @vitest/mocker, minimatch,
  parse5, zod, semver, and qs. Most are denial of service or Windows-only command
  handling.
- Swap the clean and waste water tank levels, which each showed the other's.
- Rescale the spin-motor current and airlock current bullet charts to fit live data.
- Correct the GPS status "GDOP needed" to "GDOP exceeded".

## 2026-10.001 - Modernize

### Change

- Remove Postgres in favour of in-memory buffering backed by disk. Historical capture
  moves to iss-telemetry-capture.
- Replace socket.io with SSE.
- Round each value the stream sends to the decimals the page needs to reduce stream
  bandwidth.
- Cut means on channels where no mean is used in presentation. Also bandwidth.
- Gzip the stream for clients that accept it, and send live records a second at a time so
  each second compresses against the last. Also bandwidth.
- Replace webpack+Babel-based building with basic Vite.
- Replace JS with TS, React/Flummox et al. with Preact.
- Update all remaining libraries, e.g., D3 and three.js.
- Match parameter precision to NASA resolution, and coordinate units, for coolant flow,
  tank pressure, gyroscope vibration, and attitude rate change.
- Head the actual attitude as LVLH, the frame its quaternion always uses, and present the
  controller's frame separately.

### Add

- Show how far each solar array's rotation deviates from its group's mean, with the
  mirroring of its mounting undone.
- Follow the system's dark mode.

### Remove

- Remove Preact: each view draws its cell with the DOM alone.
- Remove Luxon: the UTC times and durations format with the built-in Date.
- Remove the `/rss.xml` feed.
- Remove Slack integration.
- Remove the solar arrays' mean rotation and incidence rows.
- Remove the gyroscope vibration alarm lights until we have definitive thresholds.
- Remove the photovoltaic orientation procedure.

### Fix

- Correct chart sizing and layouts across resizes and smaller viewports.
- Replace voltage totals with deviations from group means.
- Correct units and labels: coolant and tank pressures, voltages, airlocks' supply and
  umbilicals, and the desaturation light.
- Filter stream updates to those in STDEFAULT (AOS) or STSTATIC.
- Correct the handling of stream updates timestamped late December.
- Unify zero/dash presentations.
- Resize charts when the window resizes.
- Convert bullet charts' mean markers into the unit of their measure.
