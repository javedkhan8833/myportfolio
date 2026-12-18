# Security Policy & Controls

This document outlines the security architecture built into the portfolio application and how to report security vulnerabilities.

## 1. Built-in Security Controls

### Input Validation & Sanitization
- All incoming mutations (contact form submissions, project CRUD, profile updates) are validated server-side via dedicated Laravel `FormRequest` classes (`StoreContactMessageRequest`, `StoreProjectRequest`, `UpdateProjectRequest`, `UpdateProfileSettingRequest`).
- External URLs (`live_url`, `repo_url`, `github_url`, `linkedin_url`, `x_url`, `website_url`, `resume_url`) are validated with Laravel's `url:http,https` rule to prevent `javascript:` or `data:` URI injection.
- Mass assignment is strictly controlled via explicit `$fillable` definitions on all Eloquent models.

### Anti-Spam & Abuse Prevention (Contact Form)
- **Rate Limiting**: `POST /contact` is protected by a named rate limiter (`throttle:contact`, 10 requests per minute per IP) configured in `AppServiceProvider`, returning a friendly inline error message if exceeded.
- **Honeypot Field**: The contact form includes a hidden, non-focusable `hp_field` input. Submissions with a populated honeypot value are rejected via validation without storing spam records.

### Cross-Site Request Forgery (CSRF) & XSS
- All state-changing web routes inherit Laravel's `web` middleware group with automatic CSRF token verification handled seamlessly by Inertia.js.
- React escapes rendered text by default; no `dangerouslySetInnerHTML` is used anywhere in the application.

### Authentication & Authorization
- Admin routes (`/dashboard`, `/admin/*`, `/settings/*`) are protected by Laravel's `auth` middleware.
- Passwords are hashed using Laravel's configured `bcrypt`/`argon` driver and never exposed in API or Inertia responses (`$hidden` on `User`).
- Session cookies use `HttpOnly` and `SameSite=Lax` defaults; enable `SESSION_SECURE_COOKIE=true` over HTTPS in production.

### HTTP Security Headers
`App\Http\Middleware\SecurityHeaders` appends baseline hardening headers to responses:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

## 2. Production Hardening Checklist

Before deploying to production:
1. Set `APP_ENV=production` and `APP_DEBUG=false` in `.env`.
2. Rotate `APP_KEY` and replace the seeded admin credentials (`admin@example.com`).
3. Enforce HTTPS and set `SESSION_SECURE_COOKIE=true`.
4. Configure real SMTP credentials (`MAIL_MAILER=smtp`) if enabling email notifications.
5. Disable public user registration in `routes/auth.php` if this is a single-owner portfolio.
6. Run `composer audit` and `npm audit` regularly to patch dependency vulnerabilities.

## 3. Reporting a Vulnerability

If you discover a security vulnerability in this repository:
1. **Do not** open a public GitHub issue.
2. Email the repository owner directly with a clear description, reproduction steps, and potential impact.
3. Expect an acknowledgment within 48 hours and a coordinated fix before public disclosure.
