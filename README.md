# Salim — BAC Génie Civil Companion

An offline-first, multilingual study companion for the Algerian Baccalaureate, designed around the **Génie Civil** stream.

## Included in v1

- **Three interface languages:** Arabic (RTL), French and English.
- **Daily dashboard:** tasks due, completion ring, focused time and a daily thought.
- **Planner:** choose a date, organize tasks and see unfinished earlier tasks.
- **Task management:** subject, chapter, Learn / Recall / Practice / Review type, priority, target date and estimated duration.
- **Spaced revision:** completing a Learn task can automatically create review tasks at +1, +3, +7, +14 and +30 days. This can be disabled in Settings.
- **Focus timer:** countdown presets (25, 50, 60 and 90 minutes), five-minute break, stopwatch, pause/resume and linked study tasks.
- **Progress:** focused time, completed tasks, study streak, weekly activity, time by subject and chapter mastery.
- **Chapter tracking:** Understand, Recall, Practice and Exam Ready stages.
- **Mistake notebook:** record the mistake and the correction.
- **BAC countdown**, daily motivational thoughts, JSON backup and restore.
- **Local-first storage:** no account or internet connection is needed after the app has loaded and its offline files have been cached.

## Run locally

Serve the repository root from a local HTTP server (service workers do not work from a `file://` URL). For example, with Python installed:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Install on Android

1. Enable GitHub Pages for this repository: **Settings → Pages → Deploy from a branch**.
2. For a preview, select branch `feature/bac-tracker-v1` and folder `/(root)`. Alternatively, merge the pull request and publish `main`.
3. Open the published HTTPS site in Chrome on Android.
4. Use Chrome's **Install app** or **Add to Home screen** command.
5. Launch Salim from the home screen. After the first successful load, the service worker caches the application for offline use.

The PWA is installable on Android; this repository does **not** yet contain a native APK. A native Android wrapper (for example, with Capacitor) can be a later release.

## Data and privacy

Tasks, sessions, chapters, errors and settings are stored in the browser's local storage on that device. Use **Settings → Export backup** regularly. To move to another device, export the JSON file and import it there. There is no cloud synchronization in v1.

## Important first-release notes

- The exam date must be set by the student; the countdown is not pre-filled with an unverified date.
- Subject names are seeded for the Algerian bac workflow. Chapter lists and exact Génie Civil syllabus coverage are student-configurable and should be populated against the current official programme.
- Time studied is shown separately from task completion and chapter mastery. Time alone is not presented as proof of learning.
- Test on the target Android phone and confirm backup/restore before relying on it for the full school year.

## Project structure

- `index.html` — application shell
- `styles.css` — responsive visual system and RTL layout
- `app.js` — offline loader
- `app.part1`–`app.part6` — compressed application bundle segments
- `manifest.json`, `sw.js`, `icons/icon.svg` — PWA installation, offline cache and app icon
