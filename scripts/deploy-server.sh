#!/usr/bin/env bash
# Runs ON THE SERVER (called over SSH by scripts/deploy.sh, or run manually).
# Usage: cd ~/domains/procvstudio.org/public_html/portfolio && bash scripts/deploy-server.sh
set -euo pipefail

cd "$(dirname "$0")/.."
echo "==> Deploying in: $(pwd)"

echo "==> Pulling latest code"
git pull --ff-only

echo "==> Installing PHP dependencies (scripts disabled: shared hosting blocks proc_open)"
if command -v composer >/dev/null 2>&1; then
    composer install --no-dev --optimize-autoloader --no-interaction --no-scripts
else
    echo "    composer not in non-interactive PATH; skipping (vendor/ already installed)"
fi

echo "==> Running migrations"
php artisan migrate --force

echo "==> Ensuring storage symlink (uploads, screenshots, certificates)"
if [ ! -e public/storage ]; then
    ln -s ../storage/app/public public/storage
    echo "    created public/storage"
fi

echo "==> Removing public/.htaccess (breaks LiteSpeed here; root .htaccess handles routing)"
rm -f public/.htaccess

echo "==> Fixing permissions"
chmod -R 775 storage bootstrap/cache database 2>/dev/null || true
chmod 664 database/database.sqlite 2>/dev/null || true

echo "==> Refreshing caches"
php artisan optimize:clear
php artisan config:cache

if [ ! -f public/build/manifest.json ]; then
    echo "WARNING: public/build/manifest.json is missing - the site will return 500 until the build is uploaded."
fi

echo "==> Deploy complete."
