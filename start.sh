#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

# Saved server configuration
export FRONTEND_PORT="${FRONTEND_PORT:-5999}"
export BACKEND_PORT="${BACKEND_PORT:-5998}"

BACKEND_PID=""

cleanup() {
  if [[ -n "$BACKEND_PID" ]] && kill -0 "$BACKEND_PID" 2>/dev/null; then
    echo "Stopping backend (PID $BACKEND_PID)..."
    kill "$BACKEND_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

echo "========================================="
echo "  HabitOS Single-Command Launcher"
echo "  Frontend Port : $FRONTEND_PORT"
echo "  Cloud Backend : Firebase (client SDK)"
echo "========================================="

# 1. Ensure frontend dependencies exist
if [[ ! -d "$ROOT_DIR/node_modules" ]]; then
  echo "Installing frontend dependencies..."
  npm install
fi

# 2. Optional local backend support (if backend/ or server/ is added later)
for dir in backend server; do
  if [[ -d "$ROOT_DIR/$dir" ]]; then
    if [[ -f "$ROOT_DIR/$dir/package.json" ]]; then
      echo "Starting Node backend in $dir/ on port $BACKEND_PORT..."
      (
        cd "$ROOT_DIR/$dir"
        [[ -d node_modules ]] || npm install
        PORT="$BACKEND_PORT" npm start
      ) &
      BACKEND_PID=$!
      break
    elif [[ -f "$ROOT_DIR/$dir/app.py" || -f "$ROOT_DIR/$dir/main.py" ]]; then
      echo "Starting Python backend in $dir/ on port $BACKEND_PORT..."
      (
        cd "$ROOT_DIR/$dir"
        PORT="$BACKEND_PORT" python3 -m uvicorn main:app --host 0.0.0.0 --port "$BACKEND_PORT" 2>/dev/null \
          || PORT="$BACKEND_PORT" python3 app.py
      ) &
      BACKEND_PID=$!
      break
    fi
  fi
done

# 3. Start Vite frontend on saved port 5999
echo "Starting HabitOS frontend at http://localhost:$FRONTEND_PORT/"
exec npx vite --host --port "$FRONTEND_PORT"
