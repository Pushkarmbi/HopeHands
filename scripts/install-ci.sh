#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  exec "${script_dir}/sites-env.sh" -- "$0" "$@"
fi

command -v timeout >/dev/null || {
  echo "install-ci.sh requires GNU timeout." >&2
  exit 69
}

echo "Installing locked Angular dependencies..."
timeout --signal=TERM --kill-after="${SITES_INSTALL_KILL_AFTER:-15s}" \
  "${SITES_INSTALL_TIMEOUT:-8m}" \
  npm ci --cache "${SITES_PROJECT_ROOT}/.sites-runtime/npm-cache" --no-audit --no-fund

[[ -x "${SITES_PROJECT_ROOT}/node_modules/.bin/ng" ]] || {
  echo "npm ci finished but Angular CLI is unavailable." >&2
  exit 69
}

echo "Angular dependencies installed."
