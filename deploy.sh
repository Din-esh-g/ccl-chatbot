#!/usr/bin/env sh
set -e
# Navigate to the build output directory
npm run build
cd dist
#GitHub Pages deployment
git init
git add -A
git commit -m 'deploy'
git push -f git@github.com:Din-esh-g/ccl-chatbot.git master:chat-branch
# Navigate back to the previous directory
cd -
