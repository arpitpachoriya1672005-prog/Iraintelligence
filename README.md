# Ira Intelligence

Ira Intelligence is a powerful Cross-App Intelligence & Home Screen Widget System built with React Native. It aggregates local on-device signals from calendar, contacts, health, app usage, and music history to provide contextual, time-aware suggestions directly to the home screen via native widgets.

## Assignment deliverables (verification)

| Deliverable | Status | Notes |
|-------------|--------|--------|
| High-level architecture + diagram | **Yes** | `docs/ARCHITECTURE.md` (Mermaid) |
| Low-level design | **Yes** | `docs/LOW_LEVEL_DESIGN.md` (widgets, pipeline, engine, permissions) |
| Android Glance widgets (S/M/L) | **Yes** | `widget/` — dark/light palette, tap zones, `iraintelligence://` deep links, `updatePeriodMillis` ≈ 15 min |
| Android optional refresh animation | **Partial** | OS-driven refresh; no custom animated indicator |
| iOS WidgetKit (S/M/L + lock) | **Yes** | Target **IraWidgetExtension** in `IraIntelligence.xcodeproj` embeds `ios/IraWidget/*` (WidgetKit, timelines, `Link` → `iraintelligence://`). Extension deployment **iOS 16+** (lock screen families). Shared App Group data from RN is still optional (see `useWidget.ts`). |
| Native cross-app modules | **Yes** | Calendar, contacts, health, music, app usage, installed apps (Android categorization heuristics). iOS app usage is mocked (platform limit). |
| RN hooks | **Yes** | `useCrossAppData`, `useWidget` (Android snapshot + refresh), `useContextualSuggestions`, `usePermissions` |
| Suggestion engine | **Yes** | Rule-based; `message`, `relevanceScore`, `source`, optional `action` (deeplink). Includes **presence** rule (`PresenceMomentRule`). |
| Permission UX | **Yes** | Progressive onboarding + `PermissionSettings` + re-check on focus; health/usage use native prompts where applicable |
| Tests | **Partial** | Jest for engine + app smoke; Android/iOS **native unit files exist** (`HealthModuleTest.kt`, `HealthModuleTests.swift`) — run in Android Studio / Xcode |
| Documentation | **Yes** | This README + `docs/` |

**App UI:** `src/presentation/App.tsx` — onboarding → home (suggestions + sync widget) → settings.

## Setup Instructions

### Environment
- Node.js >= 18
- React Native 0.73.4
- JDK 17
- Xcode 15+

### Installation
1. `npm install`
2. Run standard metro bundler:
   `npm start`

### Running iOS
```bash
cd ios
pod install
cd ..
npm run ios
```
*Note: Due to the custom pure Swift/Objective-C native module implementations, if building from Xcode directly, refer to `ios/IraIntelligence.xcodeproj` and ensure the bridging headers are correctly configured in Build Settings.*

### Running Android
```bash
npm run android
```

## Architecture

The project strictly follows Clean Architecture:
- **Domain Layer**: Contains Entities (`Suggestion.ts`, `CalendarEvent.ts`) and the Use Cases/Suggestion Engine logic.
- **Data Layer**: Repositories bridging native data to domain logic. Contains the `CacheManager` with LRU logic for reducing cross-app IPC overhead.
- **Presentation Layer**: React Native UI screens, widgets, and Hooks.

## Testing
Run the Jest suite for the TypeScript Contextual Engine framework:
```bash
npm test
```
