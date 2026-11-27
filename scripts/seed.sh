#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "======================================"
echo "        Seeding Amdox ERP"
echo "======================================"

cd "$ROOT_DIR/backend"

echo ""
echo "Running database seed..."

npm run seed

echo ""
echo "======================================"
echo "       Seeding completed"
echo "======================================"