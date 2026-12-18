# System Architecture

## 1. Architectural Pattern

This application is a **Laravel + Inertia.js + React monolith**:

- **Laravel** owns routing, controllers, authentication, authorization, validation, database persistence (Eloquent ORM), and security middleware.
- **Inertia.js** bridges Laravel controllers directly to React page components by returning JSON page props on XHR navigations and full HTML on initial page loads—eliminating the need for a separate REST API layer, client-side router duplication, or token auth boilerplate.
- **React 19 + TypeScript + shadcn/ui** renders both the public portfolio experience and the authenticated admin dashboard.

```text
Browser (React + Inertia)
   │
   ├── GET /                        ──► PortfolioController@index       ──► portfolio/home.tsx
   ├── GET /projects/{slug}         ──► PortfolioController@show        ──► portfolio/project-show.tsx
   ├── POST /contact                ──► ContactController@store         ──► DB (contact_messages) + flash
   │
   └── [auth middleware]
       ├── GET /dashboard           ──► Admin\DashboardController@index ──► dashboard.tsx
       ├── /admin/projects          ──► Admin\ProjectController         ──► admin/projects.tsx
       ├── /admin/messages          ──► Admin\ContactMessageController  ──► admin/messages.tsx
       └── /admin/portfolio-profile ──► Admin\ProfileSettingController  ──► admin/profile-settings.tsx
```

## 2. Database Schema

### `projects`
| Column | Type | Notes |
| --- | --- | --- |
| `id` | bigint (PK) | Auto-increment |
| `title` | string | Project title |
| `slug` | string (unique) | URL-safe identifier |
| `summary` | string | Short card description |
| `description` | text | Detailed case study / overview |
| `category` | string | e.g. `Full-Stack`, `Frontend`, `Backend`, `Open Source` |
| `tech_stack` | json | Array of technology labels |
| `live_url` | string (nullable) | Live deployment link |
| `repo_url` | string (nullable) | Source repository link |
| `image_url` | string (nullable) | Optional cover image URL |
| `featured` | boolean | Highlighted in featured section |
| `published` | boolean | Visible on public portfolio |
| `sort_order` | integer | Manual display ordering |
| `completed_at` | string (nullable) | Completion year or date label |

### `contact_messages`
| Column | Type | Notes |
| --- | --- | --- |
| `id` | bigint (PK) | Auto-increment |
| `name` | string | Sender name |
| `email` | string | Sender email |
| `subject` | string | Inquiry subject |
| `message` | text | Message body |
| `status` | string | `unread`, `read`, or `archived` |
| `ip_address` | string (nullable) | Request IP for abuse auditing |
| `user_agent` | string (nullable) | Request User-Agent |
| `read_at` | timestamp (nullable) | When first marked as read |

### `profile_settings`
Stores the portfolio owner's public bio, headline, availability status, skills array, and contact/social details so everything on the public portfolio can be updated from the admin panel without code deploys.

## 3. Directory Structure

```text
app/
├── Http/
│   ├── Controllers/
│   │   ├── PortfolioController.php
│   │   ├── ContactController.php
│   │   └── Admin/
│   │       ├── DashboardController.php
│   │       ├── ProjectController.php
│   │       ├── ContactMessageController.php
│   │       └── ProfileSettingController.php
│   ├── Middleware/
│   │   ├── HandleInertiaRequests.php
│   │   └── SecurityHeaders.php
│   └── Requests/
│       ├── StoreContactMessageRequest.php
│       ├── StoreProjectRequest.php
│       ├── UpdateProjectRequest.php
│       └── UpdateProfileSettingRequest.php
└── Models/
    ├── User.php
    ├── Project.php
    ├── ContactMessage.php
    └── ProfileSetting.php

resources/js/
├── components/
│   ├── ui/                  # shadcn/ui primitives
│   └── portfolio/           # Portfolio-specific components (navbar, cards, contact form, footer)
├── layouts/                 # App & auth layouts
├── pages/
│   ├── portfolio/           # Public home & project detail pages
│   ├── admin/               # Admin projects, messages, and profile management
│   └── dashboard.tsx        # Admin overview
└── types/                   # Shared TypeScript interfaces
```
