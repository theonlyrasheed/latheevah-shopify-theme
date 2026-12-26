#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

STORE="${SHOPIFY_STORE:-latheevah.myshopify.com}"
THEME="${SHOPIFY_THEME:-Latheevah v1.0 — Staging}"

usage() {
  cat <<'EOF'
Usage: scripts/shopify_sync.sh <command>

Environment overrides:
  SHOPIFY_STORE   (default: latheevah.myshopify.com)
  SHOPIFY_THEME   (default: Latheevah v1.0 — Staging)

Commands:
  check         Run shopify theme check
  list          List themes on the store
  push-initial  Upload a new unpublished staging theme (includes settings & templates)
  push-code     Push code only (ignores config/settings_data.json and templates/*.json)
  pull-admin    Pull Theme Editor JSON (config/settings_data.json and templates/*.json)
  dev           Start local shopify theme dev preview
EOF
}

cmd="${1:-}"
case "$cmd" in
  check)
    exec shopify theme check
    ;;
  list)
    exec shopify theme list --store "$STORE"
    ;;
  push-initial)
    exec shopify theme push --unpublished --theme "$THEME" --strict --store "$STORE"
    ;;
  push-code)
    exec shopify theme push --theme "$THEME" --strict --ignore config/settings_data.json --ignore "templates/*.json" --store "$STORE"
    ;;
  pull-admin)
    exec shopify theme pull --theme "$THEME" --only config/settings_data.json --only "templates/*.json" --store "$STORE"
    ;;
  dev)
    exec shopify theme dev --store "$STORE"
    ;;
  ""|-h|--help)
    usage
    ;;
  *)
    printf 'Unknown command: %s\n\n' "$cmd" >&2
    usage >&2
    exit 1
    ;;
esac
