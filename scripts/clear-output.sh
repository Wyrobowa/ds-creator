#!/usr/bin/env bash
set -euo pipefail

OUTPUT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/output"

if [[ ! -d "${OUTPUT_DIR}" ]]; then
  echo "output directory does not exist: ${OUTPUT_DIR}"
  exit 0
fi

find "${OUTPUT_DIR}" -mindepth 1 -maxdepth 1 ! -name '.gitkeep' -exec rm -rf {} +

echo "cleared ${OUTPUT_DIR} (kept .gitkeep)"
