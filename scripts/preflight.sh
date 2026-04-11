#!/bin/bash
echo "🔍 Starting ShopPulse Pre-flight Check..."

# Check if dependencies exist
if [ -d "node_modules" ]; then
  echo "✅ Dependencies found."
else
  echo "❌ Error: node_modules not found. Run 'pnpm install' or 'npm install' first."
  exit 1
fi

echo "🚀 Pre-flight check passed!"