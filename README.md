# Personal Portfolio Website

A clean, minimalist personal portfolio web application built with **Laravel 12**, **Inertia.js v2**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui**.

It showcases portfolio projects with category filtering and project detail views, displays personal contact details and availability, includes a spam-protected contact form, and provides an authenticated admin dashboard to manage projects, profile details, and incoming contact messages.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Laravel 12 (PHP 8.2+) |
| Frontend Bridge | Inertia.js v2 + Ziggy |
| UI Framework | React 19 + TypeScript |
| Styling & Components | Tailwind CSS v4 + shadcn/ui (Radix UI + Lucide Icons) |
| Database | SQLite (zero-config local default; compatible with MySQL/PostgreSQL) |
| Tooling | Vite 6, Laravel Pint, ESLint, Prettier, PHPUnit |

## Key Features

- **Generic & White-Label Ready**: Hand this repository to anyone—configure site title, owner name, role, portrait, brand accent theme (`indigo`, `violet`, `emerald`, `amber`, `rose`, `sky`), hero metrics, services, skills, projects, and contact details via `.env`, `php artisan portfolio:setup`, or the Admin Dashboard without touching code.
- **Polished, High-Impact Public Portfolio**: Ambient gradient/grid hero, glassmorphic navigation and identity card, capabilities/services section, filterable project cards with cover previews, and dedicated case study pages.
- **Contact Details & Form**: Direct contact links (email with click-to-copy, phone, location, social profiles, availability badge) alongside a validated, rate-limited, honeypot-protected contact form.
- **Dark & Light Mode**: Persistent theme switcher supporting Light, Dark, and System preferences with proper `color-scheme` support.
- **Admin Dashboard**: Authenticated workspace for managing portfolio projects (create, edit, cover images, publish/feature, delete), customizing all site branding/profile settings, and triaging contact messages (unread, read, archived, delete).
- **Security by Default**: CSRF protection, contact form rate limiting, honeypot spam guard, FormRequest validation, and HTTP security headers middleware.

## Project Documentation

- [DESIGN.md](./DESIGN.md) — Visual language, design tokens, typography, component standards, and accessibility guidelines.
- [SECURITY.md](./SECURITY.md) — Security architecture, threat mitigations, and vulnerability reporting policy.
- [ARCHITECTURE.md](./ARCHITECTURE.md) — System design, Inertia monolith flow, database schema, and directory structure.
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Local workflow, code formatting, linting, and testing standards.

## Getting Started

### Prerequisites

- PHP 8.2+ with SQLite extension (`pdo_sqlite`)
- Composer 2.x
- Node.js 20+ and npm

### Installation

```bash
# 1. Install PHP dependencies
composer install

# 2. Install frontend dependencies
npm install

# 3. Configure environment
cp .env.example .env
php artisan key:generate

# 4. Run database migrations and seed sample portfolio data
php artisan migrate --seed

# 5. Build frontend assets (or run Vite in dev mode)
npm run build
```

### Local Development

Run the Laravel server and Vite dev server concurrently:

```bash
composer dev
```

Or run them separately:

```bash
php artisan serve
npm run dev
```

### Quick Personalization for Any Owner

After installing, configure your own identity and admin account in seconds:

```bash
php artisan portfolio:setup
```

Or pass flags non-interactively (add `--clear-samples` to start with an empty project list):

```bash
php artisan portfolio:setup --name="Jane Doe" --role="Product Engineer" --email="jane@example.com" --accent=emerald --clear-samples
```

Everything can also be edited anytime from **Admin Dashboard → Portfolio Profile** (`/admin/portfolio-profile`) and **Projects** (`/admin/projects`).

### Default Seeded Admin Credentials

After running `php artisan migrate --seed`, you can sign in at `/login` using:

- **Email**: `admin@example.com`
- **Password**: `password`

> **Important**: Change the admin password immediately before deploying to any public environment.

## Testing & Code Quality

```bash
# Run PHPUnit feature and unit tests
php artisan test

# Check TypeScript compilation
npx tsc --noEmit

# Build production assets
npm run build

# Format PHP code with Laravel Pint
./vendor/bin/pint

# Lint & format frontend code
npm run lint
npm run format
```

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
