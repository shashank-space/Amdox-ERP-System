#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "======================================"
echo "        Building Amdox ERP"
echo "======================================"

echo ""
echo "Building backend..."

cd "$ROOT_DIR/backend"

npm ci
npm run build

echo ""
echo "Backend build completed successfully."

echo ""
echo "Building frontend..."

cd "$ROOT_DIR/frontend"

npm ci
npm run build

echo ""
echo "Frontend build completed successfully."

echo ""
echo "======================================"
echo "      Build completed successfully"
echo "======================================"