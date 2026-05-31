# Votka - Custom Android Keyboard

## Overview
Votka is a custom Android keyboard app (Gboard replacement) with a companion app
for theming and customization. The native keyboard is implemented as an Android
`InputMethodService` in Kotlin, packaged automatically by an Expo Config Plugin.

## Architecture

### Native Keyboard (Android only)
- **`/app/frontend/plugins/votka-keyboard.js`** — Expo Config Plugin that, during
  `expo prebuild`, injects the IME service into the generated `android/` project.
- **`/app/frontend/plugins/templates/VotkaKeyboardService.kt`** — full Kotlin
  `InputMethodService` implementation. Renders a QWERTY/numbers/symbols keyboard
  procedurally, handles shift / caps-lock / backspace (with hold-to-delete-word) /
  enter (respects EditorInfo actions) / space / mode-switch. Reads its theme +
  settings from `<filesDir>/votka_config.json` on every onStartInputView.
- **`/app/frontend/plugins/templates/method.xml`** — IME metadata (English subtype).
- Manifest entries (service + `BIND_INPUT_METHOD` permission + IME intent filter)
  are added by the plugin.

### Companion App (Expo Router)
- `app/_layout.tsx` — root Stack + SafeArea + status bar + icon font preload.
- `app/index.tsx` — boot redirect (onboarding vs tabs).
- `app/onboarding.tsx` — 3-slide intro.
- `app/setup.tsx` — step-by-step "Set as default" tutorial with deep link to
  `android.settings.INPUT_METHOD_SETTINGS`.
- `app/(tabs)/index.tsx` — Home: active-theme banner, primary CTA, quick actions, tips.
- `app/(tabs)/preview.tsx` — In-app keyboard mirror (same layout/behavior as Kotlin).
- `app/(tabs)/themes.tsx` — 2-column grid, 8 preset themes, instant apply.
- `app/(tabs)/settings.tsx` — haptics / sounds / auto-cap toggles, key-height &
  corner-radius steppers, link to Android settings, about card.

### Shared State
- **`/app/frontend/src/store/useSettings.ts`** — settings hook backed by
  AsyncStorage via `@/src/utils/storage`. Mirrors every change to a JSON file
  the native IME reads.
- **`/app/frontend/src/utils/votkaConfig.ts`** — writes
  `<documentDirectory>/votka_config.json` (which maps to `filesDir` on Android,
  giving the IME service direct read access — no native bridge required).
- **`/app/frontend/src/data/themes.ts`** — 8 preset themes (Light, Dark, Pastel
  Dream, Neon Cyber, Monochrome, Sunset, Ocean, Mint) + app color palette.

## Features
- 8 preset keyboard themes with live preview
- Adjustable key height (40–64dp) and corner radius (2–20dp)
- Haptic feedback, key sounds, auto-capitalization toggles
- QWERTY layout + numbers/symbols mode (shift cycles between them)
- Shift / Caps lock (long-press shift), hold-to-delete-word on backspace
- Enter respects EditorInfo actions (Search, Go, Done, Send, etc.)
- Splash → onboarding → setup tutorial first-run flow

## Tech Stack
- Expo SDK 54, React Native 0.81, expo-router 6, react-native-reanimated 4
- Kotlin native IME (Android `InputMethodService`)
- AsyncStorage + JSON file bridge (no native bridge module needed)

## Important Build Note
The native keyboard does **not** work in Expo Go. It requires an actual APK build:
1. User taps "Publish" in Emergent
2. Generates Android build (config plugin runs `expo prebuild` → adds IME service)
3. Installs APK on an Android device
4. Settings → Languages & input → On-screen keyboard → enable Votka → set as default

The companion app (themes, preview, settings) works in Expo Go preview today.

## Backend
Minimal — only the default `/api/` health endpoint. App state is fully local
(AsyncStorage + JSON config file). No auth, no remote database.
