@echo off
setlocal

if not exist node_modules (
  echo Installing dependencies (one-time)...
  npm install
)

echo Launching Habit Quest on http://localhost:5173 ...
start "" http://localhost:5173
npm run dev
