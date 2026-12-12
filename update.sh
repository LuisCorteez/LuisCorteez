#!/usr/bin/env bash
# Trae los cambios de GitHub solo si hay algo nuevo.
DEST="/var/www/cv"
cd "$DEST" || exit 1

git fetch --quiet origin
LOCAL=$(git rev-parse @)
REMOTE=$(git rev-parse @{u})

if [ "$LOCAL" != "$REMOTE" ]; then
  git pull --ff-only --quiet
  echo "$(date '+%F %T')  Actualizado a $(git rev-parse --short HEAD)"
fi
