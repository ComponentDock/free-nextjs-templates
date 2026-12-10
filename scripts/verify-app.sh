#!/bin/bash
# Per-app verification gate (see docs/verification.md).
# Usage: bash scripts/verify-app.sh <app-name>
# Runs typecheck + lint + 100%-coverage tests + static-export build for ONE app.
set -e

APP="${1:?usage: verify-app.sh <app-name>}"
PKG="@free-nextjs-templates/${APP}"

if [ ! -d "apps/${APP}" ]; then
  echo "error: apps/${APP} does not exist" >&2
  exit 1
fi

echo "==> verify-app: ${APP} (per-app gate)"
npx tsc --noEmit
npx eslint .
# Deterministic coverage run for this app's tests.
npx vitest run "apps/${APP}" \
  --coverage.enabled=true --coverage.provider=v8 \
  --coverage.include="apps/${APP}/src/**" \
  --coverage.reporter=text \
  --coverage.thresholds.lines=100 --coverage.thresholds.functions=100 \
  --coverage.thresholds.branches=100 --coverage.thresholds.statements=100
npm run build --workspace "${PKG}"
test -f "apps/${APP}/out/index.html" || { echo "error: no static export out/index.html" >&2; exit 1; }
echo "==> OK: ${APP} passed the per-app gate"
