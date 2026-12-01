# Finish Biogas App and Prepare Android Studio Export

## Work
- Confirm the current app builds cleanly and its existing tests and key learning flows still pass.
- Configure a static production output for the self-contained home screen so Capacitor can package it locally.
- Add Capacitor tooling and Android support, set the official app name and a stable reverse-domain application ID, and create the Android Studio project.
- Keep browser offline support guarded, and avoid registering a separate web service worker inside the packaged Android app.
- Verify the production assets, Android project files, tests, and mobile preview; note any Android SDK/device checks unavailable here.

## Technical details
- Use TanStack Start prerendering for `/` and Capacitor's `dist/client` web assets directory.
- Use app ID `com.biogaseducational.app` as a reasonable editable default.
- Provide build/sync/open commands and retain the generated `android/` project for Android Studio import.
