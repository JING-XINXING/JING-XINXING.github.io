#!/usr/bin/env bash
# 本地预览简历页（端口避开 3000/8000 及已用项目端口）
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-52847}"
echo "http://127.0.0.1:${PORT}"
exec python3 -m http.server "$PORT" --bind 127.0.0.1
