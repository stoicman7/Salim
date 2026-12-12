# Salim — BAC Génie Civil Companion

An installable Android APK for the Algerian Baccalaureate, designed around the **Génie Civil** stream. The complete study interface is bundled locally in the APK and works offline without an account.

## Android compatibility

- Minimum Android version: **Android 8.1 (API 27)**.
- Current test-build application ID: `com.salim.bac.debug`.
- Built with Java 17, Android Gradle Plugin 8.6.1 and Gradle 8.7.
- The interface and app logic are packaged in the APK; no hosted website is required.

## Study tools

- **Three interface languages:** Arabic (right-to-left), French and English.
- **Daily dashboard:** today's tasks, saved focus time, task completion and an attributed historical quotation.
- **Planner:** daily, weekly and monthly views, with date navigation and day-level task counts.
- **Progress:** matching daily, weekly and monthly summaries; focus duration, active study days, daily average, completed/planned tasks, strongest day, activity bars/calendar and subject/chapter breakdowns.
- **Work rhythm:** a weekly total and active-day count, plus daily activity bars. Progress is based on sessions actually recorded; the app does not invent study time when the log is empty.
- **Full appearance controls:** dark, light or device appearance; eight accent colours plus a custom colour picker; small, standard or large text; relaxed or compact spacing; reduced motion. Choices are saved locally and work offline.
- **Simplified planner:** compact day/week/month controls, less repeated calendar information and a quick-add task action.
- **Task management:** subject, chapter, Learn / Recall / Practice / Review type, priority, target date and estimated duration.
- **Spaced revision:** completing a Learn task can schedule reviews at +1, +3, +7, +14 and +30 days. This can be disabled in Settings.
- **Focus timer:** 25, 50, 60 and 90-minute countdowns, a five-minute break, stopwatch, pause/resume and linked study tasks.
- **BAC syllabus and progression:** a bundled 3AS Technique Mathématique – Génie civil syllabus in English, French and Arabic. Students can tick individual courses, chapters or whole subjects; chapter, subject and overall completion percentages update immediately. Progress is saved locally on the device.
- **Chapter mastery:** Understand, Recall, Practice and Exam Ready stages.
- **Mistake notebook:** record a mistake and its correction.
- **BAC countdown**, JSON backup and restore.
- **Local-first storage:** study data is stored on the device by Android WebView.

## Build the APK with GitHub Actions

Every push to `feature/bac-tracker-v1` runs `.github/workflows/android-apk.yml`.

1. Open the repository's **Actions** tab.
2. Open the **Build Salim Android APK** workflow.
3. Open the latest successful run.
4. Download the artifact named **Salim-BAC-Genie-Civil-APK**.
5. Extract the ZIP and install `app-debug.apk` on the Android phone.

The debug APK is signed with Android's standard debug key for direct testing. It is not a Play Store release.

## Build locally

With JDK 17, Android SDK Platform 35, Build Tools 35.0.0 and Gradle 8.7 installed:

```bash
python3 tools/assemble_android_assets.py
gradle assembleDebug
```

Output: `app/build/outputs/apk/debug/app-debug.apk`.

The asset assembler verifies the encoded bundle length and checksum before writing the local WebView assets. Keep the six `app.partN` segments and integrity values in the assembler in sync when updating the app bundle.

## Data and privacy

Tasks, focus sessions, syllabus checkmarks, chapters, mistakes, planner selections and preferences are stored locally by Android WebView on that device. Use **Settings → Export backup** regularly. Export the JSON file before changing phones and import it on the new device. There is no cloud synchronization.

## First-release notes

- The exam date must be set by the student; the countdown is not pre-filled with an unverified date.
- The bundled syllabus is structured from the Algerian 3AS progressions located for 2018–2023. Confirm any 2026–2027 amendments and the lycée's teaching sequence with the subject teachers; the app does not claim that older progression documents are a newly issued 2026–2027 circular.
- Focus time, completed tasks and chapter mastery are separate indicators; time alone is not presented as proof of learning.
- The interface has been checked with browser-based layout tests and the APK build pipeline. It still needs a real-device installation test on the target phone.
