# Biogas Educational App

Learn biogas fundamentals, explore digestion systems, compare educational production estimates, and review safety guidance. Progress and saved estimates stay on the device.

## Development

```sh
bun install
bun run dev
```

Run the app tests with `bun run test`.

## Android Studio

Android Studio and its Android SDK are needed to build or run the native app. The Android Studio project is included in `android/`. Prepare its bundled app files and open it with:

```sh
bun run android:prepare
bun run android:open
```

After changing web app files, refresh the local assets and reopen the project with:

```sh
bun run android:sync
bun run android:open
```

The prepare and sync commands rebuild the app’s bundled local assets in `android/`; run one after web changes. The app’s learning progress and saved estimates remain on the device.

This workspace has no configured Android SDK, so a native APK build or emulator/device run still needs verification in Android Studio.
