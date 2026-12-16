# VoiceCloneApp (Android 8 / API 26–27)

An Android 8 app cloner + real-time voice changer built with **Kotlin**, **Android Virtualization Hooks (Android 8.0+ `IActivityManagerSingleton`)**, and a **C++17 NDK Real-Time DSP Engine**.

## Architecture Overview

1. **App Virtualization Container (`com.voiceclone.virtual`)**
   - Uses a Parallel Space / VirtualApp-style multi-process container (`:vapp0`, `:vapp1`) rather than Android Work Profiles (Island), because Work Profiles isolate apps at the OS user level and block microphone interception without root.
   - Hooks `ActivityManager.IActivityManagerSingleton` (specific to Android 8.0+ API 26+) via Java dynamic proxies to route `StubActivity` launches and isolated storage paths (`/data/data/<host>/virtual/user/0/<pkg>`).
   - Loads cloned APKs into isolated `DexClassLoader` instances.

2. **Real-Time Audio Hook & Native C++ DSP (`com.voiceclone.audio` + `app/src/main/cpp/`)**
   - **C++17 Pitch Shifter & Effects (`voice_dsp.cpp`)**: Lock-free, real-time granular/overlap-add pitch shifter (`-12` to `+12` semitones), ring-modulator robot effect, and soft-clipping limiter.
   - **Native ELF Hook (`audio_hook.cpp`)**: Scans loaded shared libraries via `dl_iterate_phdr` for PLT/GOT hooking of native audio capture (`libaudioclient.so` / `libOpenSLES.so`) inside the cloned app's process.
   - **Java AudioRecord Proxy (`AudioRecordHook.kt`)**: Processes 16-bit PCM buffers through `NativeVoiceEngine` before returning audio frames to the cloned app.

3. **Floating Voice Controller (`com.voiceclone.ui.VoiceOverlayService`)**
   - Foreground service with `SYSTEM_ALERT_WINDOW` floating bubble and expandable control panel.
   - Switch presets live (**Normal**, **Deep Male**, **Female**, **Chipmunk**, **Robot**, or **Custom Pitch**) while using any cloned app.

## Build Instructions

1. Open the `VoiceCloneApp` folder in **Android Studio** (Hedgehog / Iguana / Koala or newer).
2. Ensure **NDK** and **CMake** are installed via *SDK Manager -> SDK Tools*.
3. Sync Gradle and run on an **Android 8.0 / 8.1 (API 26–27)** device or emulator (`arm64-v8a` or `armeabi-v7a`).
4. Grant **Microphone (`RECORD_AUDIO`)** and **Display over other apps (`SYSTEM_ALERT_WINDOW`)** permissions when prompted.

## Notes on Production Hardening
- `ActivityManagerHook.kt` demonstrates the Android 8 `IActivityManagerSingleton` reflection hook. Depending on the target APK's complexity (e.g., Google Play Services, custom ContentProviders, or native anti-tamper), additional Binder hooks (`IPackageManager`, `AppOpsService`, `AudioService`) and `xhook`/`ShadowHook` integration can be added in `audio_hook.cpp`.


## Automated APK build

Changes under `VoiceCloneApp/` on the repository `main` branch, or manually starting the **Build VoiceChanger APK** workflow in GitHub Actions, builds an installable debug-signed APK. Download `voicechanger-debug-apk` from the completed workflow run's **Artifacts** section. The workflow installs Android SDK 33, NDK 25.2.9519653, and CMake 3.22.1.

## Important implementation status

The included microphone loopback screen runs the DSP inside this app. The app-cloning and cross-app microphone interception portions are currently prototypes: the native hook routine only enumerates audio libraries (it does not patch their audio-capture functions), and the virtual container does not yet launch a target app's activities. Therefore, do not interpret the current build as a working system-wide voice changer or a functioning app-cloning container.
