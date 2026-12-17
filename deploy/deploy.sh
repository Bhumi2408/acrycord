#!/usr/bin/env bash
#
# Deploys the latest code from GitHub on the VPS. See DEPLOY.md.
#
#   bash /var/www/acrycord/current/deploy/deploy.sh
#
# Each deploy is built in its own folder under releases/. The live site only
# switches once the new version has built AND started; if anything fails, the
# site keeps running the previous version.
#
# Content (MongoDB) and photos (shared/uploads) live outside the release
# folders, so a deploy never touches them.

set -Eeuo pipefail

APP_DIR="${APP_DIR:-/var/www/acrycord}"
BRANCH="${BRANCH:-main}"
PORT="${PORT:-3000}"
KEEP=3 # releases kept for going back

REPO="$(cat "$APP_DIR/shared/repo")"
NEW="$APP_DIR/releases/$(date +%Y%m%d-%H%M%S)"
PREV="$(readlink -f "$APP_DIR/current" 2>/dev/null || true)"

failed() {
  echo "!! Deploy failed. The live site was not changed."
  rm -rf "$NEW"
}
trap failed ERR

echo "==> Downloading the latest code ($BRANCH)"
git clone --quiet --depth 1 --branch "$BRANCH" "$REPO" "$NEW"
ln -s "$APP_DIR/shared/.env.local" "$NEW/.env.local"
cd "$NEW"

echo "==> Installing packages"
npm ci --no-audit --no-fund

echo "==> Building"
npm run build

trap - ERR

start() {
  pm2 delete acrycord >/dev/null 2>&1 || true
  pm2 start "$1/node_modules/next/dist/bin/next" --name acrycord --cwd "$1" --interpreter node \
    -- start -p "$PORT" -H 127.0.0.1 >/dev/null
}

healthy() {
  for _ in $(seq 1 60); do
    curl -fs -o /dev/null "http://127.0.0.1:$PORT/" && return 0
    sleep 1
  done
  return 1
}

echo "==> Starting the new version"
start "$NEW"
if ! healthy; then
  echo "!! The new version did not start. Logs: pm2 logs acrycord --lines 50"
  if [ -n "$PREV" ] && [ -d "$PREV" ]; then
    echo "==> Going back to the previous version"
    start "$PREV"
    pm2 save >/dev/null
  fi
  exit 1
fi

ln -sfn "$NEW" "$APP_DIR/current"
pm2 save >/dev/null

# remove old releases, keeping the newest $KEEP
ls -1dt "$APP_DIR"/releases/*/ | tail -n +$((KEEP + 1)) | xargs -r rm -rf

echo "==> Done. $(basename "$NEW") is live."
