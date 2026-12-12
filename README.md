# Salim — BAC Génie Civil Companion

An installable Android APK for the Algerian Baccalaureate, designed around the **Génie Civil** stream. The Android app bundles its complete study interface locally and works without an account or an internet connection.

## Android compatibility

- Minimum Android version: **Android 8.1 (API 27)**.
- Android application ID: `com.salim.bac.debug` for the current debug build.
- Built with Java 17, Android Gradle Plugin 8.6.1 and Gradle 8.7.
- The interface and all app logic are packaged inside the APK; it does not depend on GitHub Pages or a live website.

## Included in v1

- **Three interface languages:** Arabic (right-to-left), French and English.
- **Daily dashboard:** tasks due, completion ring, focused time and a daily thought.
- **Planner:** choose dates, organize tasks and see unfinished earlier tasks.
- **Task management:** subject, chapter, Learn / Recall / Practice / Review type, priority, target date and estimated duration.
- **Spaced revision:** completing a Learn task can create reviews at +1, +3, +7, +14 and +30 days. This can be disabled in Settings.
- **Focus timer:** 25, 50, 60 and 90-minute countdowns, a five-minute break, stopwatch, pause/resume and linked study tasks.
- **Progress:** focused time, completed tasks, study streak, weekly activity, time by subject and chapter mastery.
- **Chapter tracking:** Understand, Recall, Practice and Exam Ready stages.
- **Mistake notebook:** record the mistake and the correction.
- **BAC countdown**, daily thoughts, JSON backup and restore.
- **Local-first storage:** study data is stored locally by Android WebView on that device.

## Build the APK with GitHub Actions

Every push to `feature/bac-tracker-v1` runs `.github/workflows/android-apk.yml`.

1. Open the repository's **Actions** tab.
2. Open the **Build Salim Android APK** workflow.
3. Open the latest successful run.
4. Download the artifact named **Salim-BAC-Genie-Civil-APK**.
5. Extract the ZIP and install `app-debug.apk` on the Android phone.

The debug APK is signed with Android's standard debug key so it can be installed directly for testing. It is not a Play Store release.

## Build locally

With JDK 17, Android SDK Platform 35, Build Tools 35.0.0 and Gradle 8.7 installed:

```bash
python3 tools/assemble_android_assets.py
gradle assembleDebug
```

Output: `app/build/outputs/apk/debug/app-debug.apk`.

## Data and privacy

Tasks, sessions, chapters, mistakes and settings are stored locally by Android WebView on that device. Use **Settings → Export backup** regularly. To move to another device, export the JSON file and import it there. There is no cloud synchronization in v1.

## Important first-release notes

- The exam date must be set by the student; the countdown is not pre-filled with an unverified date.
- Chapter lists are student-configurable and should be populated against the current official programme for his exact session.
- Study time is shown separately from task completion and chapter mastery. Time alone is not presented as proof of learning.
- Test on the target Android phone and confirm backup/restore before relying on it for the full school year.
