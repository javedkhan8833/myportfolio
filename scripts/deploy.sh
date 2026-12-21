#!/usr/bin/env bash
# Runs on YOUR MAC. One command to ship changes to the live server:
#   ./scripts/deploy.sh            -> build + upload assets + pull + migrate + clear caches
#   ./scripts/deploy.sh --no-build -> skip the local npm build (reuse existing public/build)
#
# Setup once: cp scripts/deploy.env.example scripts/deploy.env  (then edit values)
set -euo pipefail

cd "$(dirname "$0")/.."

ENV_FILE="scripts/deploy.env"
if [ ! -f "$ENV_FILE" ]; then
    echo "Missing $ENV_FILE. Run: cp scripts/deploy.env.example scripts/deploy.env and fill it in."
    exit 1
fi
# shellcheck disable=SC1090
source "$ENV_FILE"

: "${SSH_USER:?}" "${SSH_HOST:?}" "${SSH_PORT:?}" "${REMOTE_PATH:?}"
SSH_OPTS=(-p "$SSH_PORT" -o StrictHostKeyChecking=accept-new)
REMOTE="$SSH_USER@$SSH_HOST"

if [ "${1:-}" != "--no-build" ]; then
    echo "==> Building frontend locally"
    npm run build
fi

if [ ! -f public/build/manifest.json ]; then
    echo "public/build/manifest.json not found. Run without --no-build."
    exit 1
fi

echo "==> Make sure the code is pushed"
if [ -n "$(git status --porcelain)" ]; then
    echo "WARNING: you have uncommitted changes; they will NOT be deployed (git pull only gets pushed commits)."
fi
git push

echo "==> Pulling code, migrating, clearing caches on the server"
ssh "${SSH_OPTS[@]}" "$REMOTE" "cd '$REMOTE_PATH' && git pull --ff-only"
# Run the (freshly pulled) server script so it is always up to date
ssh "${SSH_OPTS[@]}" "$REMOTE" "cd '$REMOTE_PATH' && bash scripts/deploy-server.sh"

echo "==> Uploading compiled frontend (public/build is not in git)"
if command -v rsync >/dev/null 2>&1; then
    rsync -az --delete -e "ssh ${SSH_OPTS[*]}" public/build/ "$REMOTE:$REMOTE_PATH/public/build/"
else
    ssh "${SSH_OPTS[@]}" "$REMOTE" "rm -rf '$REMOTE_PATH/public/build'"
    scp -P "$SSH_PORT" -r public/build "$REMOTE:$REMOTE_PATH/public/"
fi

echo "==> Live: ${SITE_URL:-your site}"
