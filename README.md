# Biogas Educational App

Learn biogas fundamentals, explore digestion systems, compare educational production estimates, and review safety guidance. Progress and saved estimates stay on the device.

## Development

```sh
bun install
bun run dev
```

Run the app tests with `bun run test`.

## Android Studio

Android Studio and its Android SDK are needed to build or run the native app. For the first setup, generate the Android project with:

```sh
bun run android:prepare
bun run android:open
```

After changing web app files, refresh the local assets and open the project with:

```sh
bun run android:sync
bun run android:open
```

The Android Studio project is in `android/`. The sync command rebuilds the app’s bundled local assets; re-run it after web changes.
