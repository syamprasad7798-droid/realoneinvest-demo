#!/usr/bin/env bash
# Restart the production server on :3100 (kills only the server this script started).
cd "$(dirname "$0")/../.."
if [ -f /tmp/rio-next.pid ]; then kill "$(cat /tmp/rio-next.pid)" 2>/dev/null; sleep 1; fi
nohup ./node_modules/.bin/next start -p 3100 > /tmp/next.log 2>&1 &
echo $! > /tmp/rio-next.pid
for i in $(seq 1 30); do curl -s -o /dev/null localhost:3100 && break; sleep 0.5; done
