#!/bin/bash
# Setup script for the Claude Code cloud environment (paste into the "Setup script" box).
# Runs before each new session starts. Keep it fast and idempotent.
set -e

# Browser automation for crawling JS-rendered pages and taking screenshots
npx -y playwright@latest install --with-deps chromium

# Performance + accessibility audits
npm install -g lighthouse @axe-core/cli >/dev/null 2>&1 || true

# Helpers for HTML -> clean text extraction during the content inventory
pip install --break-system-packages beautifulsoup4 trafilatura >/dev/null 2>&1 || true

# Project dependencies (phase 2, once package.json exists)
if [ -f package.json ]; then npm ci || npm install; fi
