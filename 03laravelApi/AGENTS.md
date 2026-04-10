# Repository Guidelines

## Project Structure & Module Organization
This repository contains a Laravel 12 application in `back/`. Core PHP code lives in `back/app/`, route definitions in `back/routes/`, configuration in `back/config/`, and database migrations, factories, and seeders in `back/database/`. Frontend entry points are in `back/resources/js` and `back/resources/css`, with Vite output targeting the Laravel public assets flow. Tests are organized under `back/tests/Feature` and `back/tests/Unit`.

## Build, Test, and Development Commands
Run all app commands from `back/`.

- `composer setup`: install PHP and Node dependencies, create `.env`, generate the app key, run migrations, and build frontend assets.
- `composer dev`: start the local Laravel server, queue listener, log tail, and Vite dev server together.
- `composer test`: clear cached config and run the PHPUnit test suite through Artisan.
- `npm run dev`: start only the Vite dev server.
- `npm run build`: build production frontend assets.
- `php artisan migrate`: apply database migrations to the configured database.

## Coding Style & Naming Conventions
Follow `.editorconfig`: UTF-8, LF line endings, 4-space indentation, and trimmed trailing whitespace except in Markdown. Use PSR-4 namespaces that match paths under `app/` and `tests/` (for example, `App\Models\User`). Prefer Laravel naming defaults: singular model names, plural table names, and descriptive controller or service class names. Format PHP changes with `vendor/bin/pint`.

## Testing Guidelines
PHPUnit 11 is configured via `back/phpunit.xml`. Add HTTP and integration coverage to `tests/Feature`; keep isolated logic in `tests/Unit`. Name test files with the `*Test.php` suffix and use clear method names that describe behavior. Run `composer test` before opening a PR; add or update tests whenever routes, validation, jobs, or database behavior change.

## Commit & Pull Request Guidelines
No local Git history is available in this workspace, so follow a concise, imperative commit style such as `Add product API validation`. Keep each commit scoped to one change. Pull requests should include a short summary, note any database or `.env` changes, link related issues, and include request/response examples or screenshots when UI or API behavior changes.

## Security & Configuration Tips
Do not commit secrets from `back/.env`. Prefer the included `back/database/database.sqlite` for local setup unless a feature requires another driver. If configuration appears stale, run `php artisan config:clear` before debugging.
