#!/usr/bin/env bash
# Start a local preview; report its URL and session directories as JSON.
# Usage: start-server.sh [--project-dir <path>] [--host <host>] [--url-host <host>] [--foreground|--background]
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR=""
FOREGROUND="false"
FORCE_BACKGROUND="false"
BIND_HOST="127.0.0.1"
URL_HOST=""

command -v node >/dev/null 2>&1 || { printf '%s\n' '{"error":"Node.js is required"}' >&2; exit 1; }
while [[ $# -gt 0 ]]; do
  case "$1" in
    --project-dir|--host|--url-host)
      if [[ $# -lt 2 || -z "$2" || "$2" == --* ]]; then
        printf '%s\n' '{"error":"Missing option value"}' >&2
        exit 1
      fi
      case "$1" in
        --project-dir) PROJECT_DIR="$2" ;;
        --host) BIND_HOST="$2" ;;
        --url-host) URL_HOST="$2" ;;
      esac
      shift 2
      ;;
    --foreground|--no-daemon) FOREGROUND="true"; shift ;;
    --background|--daemon) FORCE_BACKGROUND="true"; shift ;;
    *) printf '%s\n' '{"error":"Unknown option"}' >&2; exit 1 ;;
  esac
done
if [[ "$FOREGROUND" == "true" && "$FORCE_BACKGROUND" == "true" ]]; then
  printf '%s\n' '{"error":"Choose foreground or background, not both"}' >&2
  exit 1
fi
if [[ -z "$URL_HOST" ]]; then
  URL_HOST="$BIND_HOST"
  if [[ "$BIND_HOST" == "0.0.0.0" ]]; then URL_HOST="127.0.0.1"; fi
  if [[ "$BIND_HOST" == "::" ]]; then URL_HOST="::1"; fi
fi

# Use the host's background-task facility for foreground mode on Windows.
if [[ "$FORCE_BACKGROUND" != "true" ]]; then
  case "${OSTYPE:-}" in msys*|cygwin*|mingw*) FOREGROUND="true" ;; esac
  if [[ -n "${MSYSTEM:-}" || -n "${CODEX_CI:-}" ]]; then FOREGROUND="true"; fi
fi

if [[ -n "$PROJECT_DIR" ]]; then
  if [[ ! -d "$PROJECT_DIR" ]]; then
    printf '%s\n' '{"error":"Project directory does not exist"}' >&2
    exit 1
  fi
  PROJECT_DIR="$(cd "$PROJECT_DIR" && pwd)"
  SESSION_PARENT="$PROJECT_DIR/.brainstorm/tmp"
  mkdir -p "$SESSION_PARENT"
  SESSION_DIR="$(mktemp -d "$SESSION_PARENT/session-XXXXXX")"
else
  SESSION_DIR="$(mktemp -d "${TMPDIR:-/tmp}/brainstorm-XXXXXX")"
fi
mkdir -p "$SESSION_DIR/content" "$SESSION_DIR/state"
LOG_FILE="$SESSION_DIR/state/server.log"
NODE_SESSION_DIR="$SESSION_DIR"
if command -v cygpath >/dev/null 2>&1; then NODE_SESSION_DIR="$(cygpath -m "$SESSION_DIR")"; fi

# The server records its own PID; a shell PID is unreliable across platforms.
if [[ "$FOREGROUND" == "true" ]]; then
  exec env BRAINSTORM_DIR="$NODE_SESSION_DIR" BRAINSTORM_HOST="$BIND_HOST" BRAINSTORM_URL_HOST="$URL_HOST" node "$SCRIPT_DIR/server.cjs"
fi

nohup env BRAINSTORM_DIR="$NODE_SESSION_DIR" BRAINSTORM_HOST="$BIND_HOST" BRAINSTORM_URL_HOST="$URL_HOST" node "$SCRIPT_DIR/server.cjs" > "$LOG_FILE" 2>&1 &
SERVER_PID=$!
disown "$SERVER_PID" 2>/dev/null || true
for ((attempt = 0; attempt < 50; attempt++)); do
  if [[ -f "$SESSION_DIR/state/server-info" ]]; then
    node - "$NODE_SESSION_DIR" <<'NODE'
const fs = require('fs');
const path = require('path');
const info = JSON.parse(fs.readFileSync(path.join(process.argv[2], 'state/server-info'), 'utf8'));
delete info.shutdown_token;
console.log(JSON.stringify(info));
NODE
    exit 0
  fi
  if ! kill -0 "$SERVER_PID" 2>/dev/null; then
    printf '%s\n' '{"error":"Server exited during startup; inspect the session server.log"}' >&2
    printf 'Session log: %s\n' "$LOG_FILE" >&2
    exit 1
  fi
  sleep 0.1
done
printf '%s\n' '{"error":"Server did not report readiness within 5 seconds; inspect the session server.log"}' >&2
printf 'Session log: %s\n' "$LOG_FILE" >&2
exit 1
