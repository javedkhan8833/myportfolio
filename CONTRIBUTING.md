# Contributing Guide

Thank you for contributing to this portfolio project. Please follow these guidelines to keep the codebase consistent, secure, and maintainable.

## Development Workflow

1. Create a feature branch from `main` (e.g., `feat/project-filters` or `fix/contact-validation`).
2. Keep changes focused and update relevant documentation (`README.md`, `DESIGN.md`, `SECURITY.md`, or `ARCHITECTURE.md`) when adding features or changing behavior.
3. Run all quality checks before opening a pull request.

## Coding Standards

### PHP / Laravel
- Follow PSR-12 and Laravel conventions enforced by **Laravel Pint** (`./vendor/bin/pint`).
- Use dedicated `FormRequest` classes for validation rather than inline controller validation.
- Prefer typed properties, return types, and Eloquent query scopes.

### TypeScript / React / Tailwind CSS
- Keep strict TypeScript types in `resources/js/types/` with no `any` escapes unless unavoidable.
- Reuse existing shadcn/ui primitives in `resources/js/components/ui/` rather than duplicating UI controls.
- Follow the semantic color tokens and accessibility checklist in [DESIGN.md](./DESIGN.md).
- Format and lint with `npm run format` and `npm run lint`.

## Verification Checklist

Before committing or opening a PR, verify:

```bash
php artisan test
npx tsc --noEmit
npm run build
./vendor/bin/pint --test
```
