# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build + type check
npm run start    # Serve production build
```

## Project Overview

Mobile-first PWA for field QR scanning. Workers scan QR codes → product data is fetched and saved locally → bulk-synced to a central server. Designed to feel like a native app (dark, full-screen, haptic feedback).

**Phase 1 (current):** Complete UI/UX with mock data — no real DB, API, or camera yet.
**Phase 2 (planned):** Wire in Dexie.js (IndexedDB), `html5-qrcode`, Web Crypto PIN auth, Twilio OTP, Next.js API proxy routes, and Serwist service worker.

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** + **Shadcn UI** (dark-first theme, `components/ui/`)
- **lucide-react** for all icons

## Architecture

```
app/
├── (auth)/           # PIN login, first-run setup, OTP reset — no bottom nav
│   ├── layout.tsx    # Removes pb-20 from root (no BottomNav on auth screens)
│   ├── login/        # 6-digit PIN entry; any PIN passes in Phase 1
│   ├── setup/        # 3-step first-run: create PIN → confirm → phone
│   └── reset/        # 3-step: phone → OTP countdown → new PIN
├── scan/             # Full-screen camera view with overlay and mock scan
├── inventory/        # Searchable/filterable list of scanned products
├── sync/             # Pending count, sync button with progress, history log
└── layout.tsx        # Root: BottomNav + Sonner toaster; main has pb-20

components/
├── layout/BottomNav.tsx      # 3-tab nav (Scan / Inventory / Sync); badge on Sync tab
├── auth/PinPad.tsx           # Shadcn InputOTP wrapper with shake animation
├── auth/OtpStep.tsx          # 60s countdown resend timer
├── scanner/ScannerOverlay.tsx # Camera placeholder + CSS frame + sweep animation
├── scanner/ScanResultCard.tsx # Slide-up product card after a scan
├── inventory/FilterBar.tsx   # Tabs: All / Pending / Synced / Error with counts
├── inventory/ProductCard.tsx # Row: icon, name+code+time, status badge
└── sync/SyncPanel.tsx        # Summary, animated progress bar, sync button

lib/
└── mock-data.ts    # All mock products, sync log, and formatRelativeTime()
```

## Design System

All screens use a dark theme defined in `app/globals.css` as CSS custom properties (not Tailwind `dark:` variants — it's always dark):

| Role | Value |
|---|---|
| Background | `oklch(0.07 0 0)` — zinc-950 |
| Surface/Card | `oklch(0.13 0 0)` — zinc-900 |
| Primary | `oklch(0.723 0.191 149.579)` — green-500 |
| Pending | `amber-500` (inline Tailwind class) |
| Error | `oklch(0.637 0.237 25.331)` — red-500 |

`globals.css` also defines `@keyframes scan-line` (sweeping green line) and `@keyframes shake` (PIN error). Use the `.scan-line` and `.shake` classes directly.

## Key Patterns

**Mock scan flow (`/scan`):** Tap the camera area → `showResult` state → `ScanResultCard` slides up → Save/Discard resets state and shows a Sonner toast.

**PIN error:** Pass `hasError={true}` to `<PinPad>` — it auto-triggers the CSS shake and resets after 400ms.

**Relative timestamps:** Use `formatRelativeTime(timestamp)` from `lib/mock-data.ts`.

**Auth screens hide BottomNav:** The `(auth)/layout.tsx` overrides padding; the BottomNav still renders in root layout but auth screens sit above it with `min-h-screen`.

## Phase 2 Additions (not yet implemented)

Replace mock data with:
- `lib/db/index.ts` — Dexie.js singleton (ScanDB with `products`, `syncQueue`, `auth` tables)
- `lib/auth/pin.ts` — `crypto.subtle.digest('SHA-256')` hashing
- `lib/api/product-client.ts` — fetch via `/api/product/[code]` proxy
- `lib/sync/sync-service.ts` — batch POST, retry with exponential backoff
- `app/api/otp/` — Twilio Verify proxy routes
- `@serwist/next` — service worker with CacheFirst/NetworkFirst strategies
