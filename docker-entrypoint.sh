#!/bin/sh
set -e

echo "⏳ Running database migrations..."
node ace.js migration:run --force
echo "✅ Migrations complete"

echo "🚀 Starting production server..."
exec node bin/server.js
