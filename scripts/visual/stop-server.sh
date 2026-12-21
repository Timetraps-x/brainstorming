#!/usr/bin/env bash
# Stop this preview through its session endpoint; preserve content and events.
# Usage: stop-server.sh <session_dir>
set -euo pipefail
if [[ $# -ne 1 || ! -d "$1" ]]; then
  printf '%s\n' '{"error":"Supply an existing session directory"}' >&2
  exit 1
fi
command -v node >/dev/null 2>&1 || { printf '%s\n' '{"error":"Node.js is required"}' >&2; exit 1; }
SESSION_DIR="$(cd "$1" && pwd)"
if command -v cygpath >/dev/null 2>&1; then SESSION_DIR="$(cygpath -m "$SESSION_DIR")"; fi
node - "$SESSION_DIR" <<'NODE'
const fs = require('fs');
const path = require('path');
const http = require('http');
const state = path.join(process.argv[2], 'state');
const infoFile = path.join(state, 'server-info');
if (!fs.existsSync(infoFile)) {
  console.log(JSON.stringify({ status: 'not_running', files_preserved: true }));
  process.exit(0);
}
let info;
try { info = JSON.parse(fs.readFileSync(infoFile, 'utf8')); }
catch { console.error(JSON.stringify({ error: 'Invalid session server-info' })); process.exit(1); }
if (!info.shutdown_token || !Number.isInteger(info.port) || info.port < 1 || info.port > 65535) {
  console.error(JSON.stringify({ error: 'Session does not support authenticated shutdown' }));
  process.exit(1);
}
const host = info.host === '0.0.0.0' ? '127.0.0.1' : info.host === '::' ? '::1' : info.host;
const request = http.request({ hostname: host, port: info.port, path: '/_stop', method: 'POST', headers: { 'X-Brainstorm-Token': info.shutdown_token } }, response => {
  response.resume();
  if (response.statusCode !== 200) {
    console.error(JSON.stringify({ error: 'Shutdown rejected', status: response.statusCode }));
    process.exitCode = 1;
    return;
  }
  response.on('end', () => {
    let attempts = 0;
    const timer = setInterval(() => {
      if (!fs.existsSync(infoFile) && fs.existsSync(path.join(state, 'server-stopped'))) {
        clearInterval(timer);
        console.log(JSON.stringify({ status: 'stopped', files_preserved: true }));
      } else if (++attempts >= 40) {
        clearInterval(timer);
        console.error(JSON.stringify({ error: 'Shutdown was not confirmed; inspect the session log' }));
        process.exitCode = 1;
      }
    }, 50);
  });
});
request.setTimeout(2000, () => request.destroy(new Error('Shutdown request timed out')));
request.on('error', error => {
  console.error(JSON.stringify({ error: error.message, files_preserved: true }));
  process.exitCode = 1;
});
request.end();
NODE
