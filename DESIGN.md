# Design System & UI Specification

This document defines the visual language, layout principles, color tokens, typography, and accessibility standards for the portfolio website.

## 1. Aesthetic Direction: Polished Modern Studio

The interface combines clean editorial typography with modern, high-impact visual polish:

- **Configurable Brand Accent Themes**: Six built-in accent presets (`indigo`, `violet`, `emerald`, `amber`, `rose`, `sky`) defined in `resources/js/lib/accent-theme.ts` and selectable directly from the Admin dashboard—driving ambient hero glows, gradient headline emphasis, primary CTAs, top card accent bars, and hover highlights.
- **Depth & Glassmorphism**: Translucent backdrop-blurred navigation (`backdrop-blur-xl`), subtle architectural grid patterns (`.bg-grid-pattern`), elevated identity/metrics cards, and smooth hover lifts (`hover:-translate-y-1 hover:shadow-xl`).
- **Visual Project Cards**: Each project card displays an aspect-ratio cover banner (either a custom `image_url` with subtle zoom on hover or an accent-tinted geometric preview card when no image URL is set).
- **Responsive by Default**: Mobile-first flow scaling cleanly to balanced multi-column grids across tablet and desktop viewports.

## 2. Color System & Dark Mode

Colors are defined using semantic CSS custom properties in `resources/css/app.css` and mapped into Tailwind CSS v4 via `@theme`.

### Semantic Tokens

| Token | Role | Light Value | Dark Value |
| --- | --- | --- | --- |
| `--background` | Page canvas | `hsl(0, 0%, 100%)` | `hsl(0, 0%, 3.9%)` |
| `--foreground` | Primary text | `hsl(0, 0%, 3.9%)` | `hsl(0, 0%, 98%)` |
| `--card` | Elevated card surface | `hsl(0, 0%, 100%)` | `hsl(0, 0%, 3.9%)` |
| `--muted` | Subtle section & pill backgrounds | `hsl(0, 0%, 96.1%)` | `hsl(0, 0%, 6.9%)` |
| `--muted-foreground` | Secondary copy & metadata | `hsl(0, 0%, 45.1%)` | `hsl(0, 0%, 63.9%)` |
| `--primary` | Primary CTA buttons & emphasis | `hsl(0, 0%, 9%)` | `hsl(0, 0%, 98%)` |
| `--border` | Hairline dividers & card outlines | `hsl(0, 0%, 92.8%)` | `hsl(0, 0%, 14.9%)` |
| `--destructive` | Validation errors & destructive actions | `hsl(0, 84.2%, 60.2%)` | `hsl(0, 84%, 60%)` |

### Theme Switching

- Supports `light`, `dark`, and `system` modes via `useAppearance` (`resources/js/hooks/use-appearance.tsx`).
- Persists user choice in `localStorage` and a cookie so SSR/initial render avoids theme flash.
- Synchronizes `color-scheme` on `<html>` so native scrollbars and form controls match the active theme.

## 3. Typography

- **Primary Sans**: `Instrument Sans` (with system UI fallback) for headings, navigation, body copy, and UI controls.
- **Scale & Hierarchy**:
  - Hero Headline: `text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]`
  - Section Heading: `text-2xl font-semibold tracking-tight`
  - Card Title: `text-lg font-medium tracking-tight`
  - Body Copy: `text-base leading-relaxed text-muted-foreground`
  - Metadata / Labels: `text-xs font-medium uppercase tracking-wider text-muted-foreground`

## 4. Component Architecture (shadcn/ui)

All UI primitives live in `resources/js/components/ui/` and are built on Radix UI + `class-variance-authority` + `tailwind-merge`:

- **Core Primitives**: `Button`, `Card`, `Badge`, `Input`, `Textarea`, `Label`, `Separator`, `Dialog`, `Alert`, `Select`, `Checkbox`, `Tooltip`.
- **Portfolio Sections**:
  - Sticky translucent header (`backdrop-blur`) with anchor navigation, theme toggle, and admin link.
  - Hero section with availability indicator, headline, concise bio, and primary/secondary actions.
  - Skills & Capabilities strip using subtle badges.
  - Projects Grid with interactive category filter tabs, tech stack tags, live demo/source links, and detail page navigation.
  - Contact Section pairing structured contact details (email, phone, location, social links) with an accessible contact form.

## 5. Accessibility (WCAG 2.1 AA)

- **Semantic Landmarks**: Single `<main>`, proper `<header>`, `<nav>`, `<section aria-labelledby>`, and `<footer>` elements, plus a skip-to-content link.
- **Keyboard Navigation**: Visible `:focus-visible` rings on all interactive elements; Radix dialogs manage focus trapping and Escape dismissal.
- **Accessible Forms**: Every input has an explicit `<label htmlFor>`, proper `autocomplete` attributes (`name`, `email`), `aria-invalid`, and `aria-describedby` linking to inline error messages announced politely via `role="alert"` / `aria-live="polite"`.
- **Reduced Motion**: Transitions remain subtle (`150ms–200ms`) and respect `prefers-reduced-motion`.
