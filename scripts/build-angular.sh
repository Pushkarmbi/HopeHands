#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  exec "${script_dir}/sites-env.sh" -- "$0" "$@"
fi

command -v timeout >/dev/null || {
  echo "build-angular.sh requires GNU timeout." >&2
  exit 69
}

angular_cli="${SITES_PROJECT_ROOT}/node_modules/.bin/ng"
if [[ ! -x "${angular_cli}" ]]; then
  echo "Angular CLI is unavailable. Run npm run install:ci first." >&2
  exit 69
fi

echo "Building HopeHands Angular application..."
timeout --signal=TERM --kill-after=10s "${SITES_BUILD_TIMEOUT:-3m}" \
  "${angular_cli}" build --configuration production

node "${script_dir}/package-sites.mjs"
"${script_dir}/validate-artifact.sh"
