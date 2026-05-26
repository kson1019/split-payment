@AGENTS.md

## Stack
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 for layout utilities; CSS custom properties (`var(--...)`) for all colors, typography, and spacing
- **Icons:** Lucide React
- **Font:** Open Sans (`--font-sans`)

## Design Tokens
All design tokens are defined as CSS variables in `src/app/globals.css` under `@theme`, and as TypeScript in `tokens/` (colors, typography, spacing). Always use CSS variables for styling — never hardcode color values or pixel sizes.

Key token namespaces:
- `--color-text-*` — text colors
- `--color-bg-*` — background colors
- `--color-border-*` — border colors
- `--color-icon-*` — icon colors
- `--font-sans`, `--text-body-sm/md/lg`, `--text-subtitle`, `--text-banner-*` — typography

## Component Structure
```
src/components/
  native/   ← mobile app shell (StatusBar, PageHeader, BottomNavBar, NextCta, SplitTrigger)
  ui/       ← reusable content components (Button, Alert, Receipt, Allocation, ListItem, LinkWithIcon)
```

**`native/`** — appears once per screen, wraps content (chrome/frame).
**`ui/`** — reusable inside any screen's content area.

## Styling Convention
Components use **inline `style={{}}`** with CSS variables — not Tailwind utility classes for visual properties. Tailwind is used for layout (`flex`, `items-center`, `gap-*`, etc.).

Example pattern:
```tsx
<div
  className="flex flex-col items-center"
  style={{ backgroundColor: 'var(--color-bg-primary)', padding: '16px' }}
>
```

## Two Parallel Apps — Same Design

This repo contains two separate implementations of the same product:

| | Web (`/`) | Mobile (`mobile/`) |
|---|---|---|
| Framework | Next.js 16 | Expo 56 + React Native 0.85 |
| Icons | lucide-react | lucide-react-native |
| Styling | CSS variables + Tailwind | RN `StyleSheet` with token values |
| Components | `src/components/` | `mobile/src/components/` |
| Screens | `src/app/` | `mobile/src/screens/` |

**Primary target is Expo (mobile).** When implementing or verifying changes, default to the `mobile/` app unless explicitly asked for the web version.

Components in both apps share the same names and design tokens but are **separate files** — changes to one do not affect the other.

## Running locally
```bash
# Expo (primary)
cd mobile && npx expo start
# Then press 'i' for iOS simulator or scan QR code with Expo Go

# Web (secondary)
npm run dev   # localhost:3000
```

## Reviewing changes — mandatory simulator screenshot

**After every completed task, always take a simulator screenshot and show it to the user.** This is required — do not skip it or consider a task done without it.

Steps:
1. Make the code change
2. Wait ~2s for Expo Fast Refresh to apply
3. Run `xcrun simctl io <booted-device-udid> screenshot /tmp/sim-latest.png`
4. Read `/tmp/sim-latest.png` and display it inline in the response

To find the booted device UDID:
```bash
xcrun simctl list devices | grep Booted
```

If no simulator is booted, boot one first:
```bash
xcrun simctl boot <udid>
open -a Simulator
```

If the Expo server isn't running, start it:
```bash
cd mobile && npx expo start
xcrun simctl openurl booted "exp://localhost:8081"
```

Use the web (`localhost:3000`) only when explicitly asked.
