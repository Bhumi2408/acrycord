#!/usr/bin/env bash
#
# Backs up the site content (MongoDB) and admin photos. Keeps 30 days.
# Runs daily from cron — see DEPLOY.md.
#
#   bash /var/www/acrycord/current/deploy/backup.sh

set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/acrycord}"
DEST="/var/backups/acrycord"
ENV_FILE="$APP_DIR/shared/.env.local"

URI="$(grep -E '^MONGODB_URI=' "$ENV_FILE" | cut -d= -f2-)"
DB="$(grep -E '^MONGODB_DB=' "$ENV_FILE" | cut -d= -f2- || true)"
DB="${DB:-acrycord}"
STAMP="$(date +%F-%H%M)"

mkdir -p "$DEST"
mongodump --quiet --uri="$URI" --db="$DB" --gzip --archive="$DEST/db-$STAMP.archive.gz"
tar -czf "$DEST/uploads-$STAMP.tar.gz" -C "$APP_DIR/shared" uploads
find "$DEST" -type f -mtime +30 -delete

echo "Backup saved: $DEST/db-$STAMP.archive.gz and $DEST/uploads-$STAMP.tar.gz"
