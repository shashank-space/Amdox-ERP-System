#!/usr/bin/env bash

set -e

echo "======================================"
echo "       Starting Amdox ERP"
echo "======================================"

echo ""
echo "Starting backend..."
cd "$(dirname "$0")/../backend"
npm run dev &
BACKEND_PID=$!

echo ""
echo "Starting frontend..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "======================================"
echo " Amdox ERP development servers started"
echo "======================================"
echo " Backend PID : $BACKEND_PID"
echo " Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop both servers."

cleanup() {
    echo ""
    echo "Stopping Amdox ERP servers..."

    kill "$BACKEND_PID" 2>/dev/null || true
    kill "$FRONTEND_PID" 2>/dev/null || true

    echo "Servers stopped."
}

trap cleanup INT TERM EXIT

wait