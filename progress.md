# SafePay Mobile — Development Progress

## Stack
- **Framework:** Expo 56 + React Native 0.85, TypeScript
- **Primary target:** iOS Simulator (Expo Go)
- **Design source:** Figma — SafePay Component Library (`t2hAzEzpd0QDWPZxVxL60v`)
- **Design tokens:** `mobile/src/tokens/index.ts` (`colors`, `fontSize`, `radius`)

---

## Snapshots

### Pay Card — Payment Amount Selection
> `docs/screenshots/02-paycard-split-on.png`

![Pay Card screen — payment amount selection](docs/screenshots/02-paycard-split-on.png)

Payment amount options (statement balance, current balance, minimum, other) with radio selection. Entry point to the split payment flow.

---

### Pay Card — Split Enabled (Account List + Allocation + Receipt)
> `docs/screenshots/01-paycard-account-list.png`

![Pay Card screen — split enabled showing account list, allocation tile and receipt](docs/screenshots/01-paycard-account-list.png)

Shows the full split-payment section: Chase accounts rendered with inline SVG vector logos, the Ultimate Rewards allocation tile, and the live receipt updating in real time.

---

### Allocation — Default State (placeholder)
> `docs/screenshots/03-allocation-placeholder.png`

![Allocation tile — default state with 0.00 placeholder](docs/screenshots/03-allocation-placeholder.png)

Allocation tile with empty input showing the `0.00` placeholder. `$` prefix and placeholder text share identical font metrics for correct vertical alignment. Receipt shows full amount on card before any points are applied.

---

### Allocation — Filled + Receipt Live Update
> `docs/screenshots/04-receipt-split-amounts.png`

![Allocation tile filled with $100 and receipt updating live](docs/screenshots/04-receipt-split-amounts.png)

$100.00 entered — receipt reflects the split: points row shows `-$100.00` with `equals 10,000 points` sublabel, card row reduces to $412.52, total stays fixed at $512.52.

---

### Allocation — Error State
> `docs/screenshots/05-allocation-error-state.png`

![Allocation error state — exceeds available points](docs/screenshots/05-allocation-error-state.png)

Amount ($999) exceeds available points: error Alert fires at the top, allocation underline turns red, inline error text replaces microcopy, and the Confirm button disables.

---

## Changelog

### 2026-05-26

#### Allocation Component — State Variations
**File:** `mobile/src/components/Allocation.tsx`
- Added `isFocused` internal state via `TextInput` `onFocus`/`onBlur`
- Added optional `error?: string` prop
- Input underline color changes: default → `colors.border.input`, focused → `colors.border.inputActive` (blue), error → `colors.border.error`
- Amount label color: default/focused → `colors.text.subdued` (label does NOT change color on focus per Figma), error → `colors.text.error`
- Shows inline error text instead of microcopy when `error` prop is set
- Removed background color wrapper (transparent, no gray fill around tile)

#### List Item — Single Select Component
**File:** `mobile/src/components/ListItemSingleSelect.tsx` *(new)*
- Built from Figma node `1-25385`; logos from Figma node `1-25338`
- Fully vector rendering using inline `react-native-svg` (`Svg`, `Path`, `G`)
  - **Chase:** 4-piece SVG octagon assembled from translated quadrant paths in a 32×32 canvas
  - **Rewards:** 2-path SVG (star + circle outline) in 28×28 viewBox
  - **Bank:** single SVG path
  - **Citi:** high-res 504×500 RGBA transparent PNG (`assets/logo-citi.png`) sourced from Figma
- Logo slot: 64×40px, icon centered at 32px
- Radio button: 24px — unselected (gray border) / selected (blue fill + white 8px dot)
- `showDivider` prop controls bottom separator line
- Applied to `PayCardScreen` for the account selection list

#### Receipt Component
**File:** `mobile/src/components/Receipt.tsx`
- Built from Figma node `1-25374`
- `ReceiptLine` interface: `{ label, amount, pointsLabel? }`
- `pointsLabel` renders as right-aligned 12px subdued sublabel (e.g. "equals X points")
- Total row uses `fontWeight: '600'`
- Connected to live state — receipt updates dynamically as points amount is entered

#### Alert Component
**File:** `mobile/src/components/Alert.tsx` *(new)*
- Built from Figma node `1-25332`
- 4 variants: `info`, `error`, `soft`, `success`
  - `info` — Info icon, `colors.text.info`
  - `error` — TriangleAlert icon, `colors.text.error`
  - `soft` — OctagonAlert icon, `colors.text.warning`
  - `success` — CircleCheck icon, `colors.text.success`
- Optional `message` prop for 12px subdued sublabel
- Applied in `PayCardScreen` (`info`) and `SplitPaymentScreen` (`error`)

#### Status Bar
**File:** `mobile/App.tsx`
- `<StatusBar hidden />` suppresses the iOS system status bar
- `edges={[]}` on `SafeAreaView` so content fills edge-to-edge
- Note: full suppression requires a native build; Expo Go shows a partial bar

#### SplitTrigger — Divider Removed
**File:** `mobile/src/components/SplitTrigger.tsx`
- Removed `borderBottomWidth` / `borderBottomColor` — no divider between toggle and Alert

#### PayCardScreen — Refactor
**File:** `mobile/src/screens/PayCardScreen.tsx`
- Removed inline `ChaseLogo`, `CitiLogo`, `RewardsLogo`, `AccountRow`, `SplitInfoAlert` components
- Receipt driven by live state: `pointsValue`, `cardAmount`, `redeemedPoints`
- `pointsAmount` initialised as `''` — field shows placeholder instead of pre-filled `0.00`

#### SplitPaymentScreen — API Updates
**File:** `mobile/src/screens/SplitPaymentScreen.tsx`
- Removed stale `AllocationState` / `state` / `onFocus` / `onBlur` props
- Switched to `error={isOverMax ? 'Exceeds available points' : undefined}`
- Updated Alert from `type="list-error"` → `variant="error"`

---

### 2026-05-27

#### Allocation — Logo Quality
**File:** `mobile/src/components/Allocation.tsx`
- Replaced PNG `<Image>` with same inline `RewardsIcon` SVG used in `ListItemSingleSelect`
- Removed unused `icon` style

#### Allocation — Input Alignment Fix
**File:** `mobile/src/components/Allocation.tsx`
- Currency `$` and input use `fontSize: fontSize.bodyLarge` (16px) token
- Removed explicit `lineHeight` from currency `$` so both elements share the same natural font metrics with `alignItems: 'center'`
- Note: `alignItems: 'baseline'` was tried and discarded — React Native computes TextInput baseline at the bottom of the content area, causing `$` to float above the input text

#### Metro Config — Duplicate SVG Fix
**File:** `mobile/metro.config.js` *(new)*
- `blockList` excludes `../node_modules` from Metro resolver
- Fixes "Tried to register two views with the same name RNSVGFeOffset" crash caused by `react-native-svg` existing in both root workspace and `mobile/node_modules`

---

## Known Limitations / In Progress

- **iOS status bar:** `<StatusBar hidden />` works in a native build. Expo Go shows the system bar (time + signal) due to sandbox restrictions.
- **Citi logo:** Raster PNG (504×500px). All other logos are inline SVG vectors.
- **`SplitPaymentScreen`:** Missing account selection list (`ListItemSingleSelect`) — currently only shows the allocation tile and receipt.
