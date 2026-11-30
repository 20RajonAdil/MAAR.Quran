#!/bin/bash
# usage: GH_TOKEN=... tools/push-one.sh "message"   — bumps the visual.js cache version, commits everything, pushes to main
cd "$(dirname "$0")/.."
V="7.$(date +%s)"
sed -i "s#visual\.js?v=[0-9.]*#visual.js?v=$V#" index.html sw.js
for f in visual.js visual/*.js sw.js; do node --check "$f" || { echo "SYNTAX FAIL $f"; exit 1; }; done
git add -A visual.js visual index.html sw.js tools
git -c user.name=MAAR -c user.email=20rajona@gmail.com commit -q -m "$1"
git push "https://x-access-token:${GH_TOKEN}@github.com/20RajonAdil/MAAR.Quran.git" main 2>&1 | sed 's/ghp_[A-Za-z0-9]*/***/g' | tail -1
