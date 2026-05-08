#!/usr/bin/env bash
#
# Build the static export and stage a deploy commit in the GitHub Pages repo.
# Stops before pushing — you review and push manually.

set -euo pipefail

SOURCE_REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PAGES_REPO="$(cd "$SOURCE_REPO/../furqan1pk.github.io" && pwd)"

# Files in the Pages repo to keep across deploys.
KEEP=(
  ".git"
  ".gitignore"
  ".nojekyll"
  "CODE_OF_CONDUCT.md"
  "LICENSE"
  "README.md"
)

cyan() { printf "\033[36m%s\033[0m\n" "$*"; }
yellow() { printf "\033[33m%s\033[0m\n" "$*"; }
red() { printf "\033[31m%s\033[0m\n" "$*"; }

# 1. Source repo cleanliness check.
cyan "[1/7] Checking source repo cleanliness..."
cd "$SOURCE_REPO"
if [[ -n "$(git status --porcelain)" ]]; then
  red "Source repo has uncommitted changes. Commit or stash before deploying."
  git status --short
  exit 1
fi

# 2. Build.
cyan "[2/7] Building static export..."
npm run build

if [[ ! -d "out" ]]; then
  red "out/ does not exist after build. Check next.config.ts has output: \"export\"."
  exit 1
fi

# 3. Capture source SHA.
SHA="$(git rev-parse --short HEAD)"
cyan "[3/7] Source SHA: $SHA"

# 4. Pages repo cleanliness.
cyan "[4/7] Checking Pages repo cleanliness..."
cd "$PAGES_REPO"
if [[ -n "$(git status --porcelain)" ]]; then
  red "Pages repo has uncommitted changes at $PAGES_REPO."
  red "Commit, stash, or clean before deploying."
  git status --short
  exit 1
fi

# 5. Wipe old build, keep whitelist.
cyan "[5/7] Wiping old build artifacts (keeping git + license files)..."
shopt -s dotglob nullglob
for entry in "$PAGES_REPO"/*; do
  name="$(basename "$entry")"
  keep=false
  for k in "${KEEP[@]}"; do
    if [[ "$name" == "$k" ]]; then keep=true; break; fi
  done
  if ! $keep; then
    rm -rf "$entry"
  fi
done
shopt -u dotglob nullglob

# 6. Copy fresh build.
cyan "[6/7] Copying portfolio-next/out/* into Pages repo..."
cp -R "$SOURCE_REPO/out/"* "$PAGES_REPO/"
# .nojekyll is critical for serving _next/ assets.
touch "$PAGES_REPO/.nojekyll"

# 7. Stage and commit (do not push).
cyan "[7/7] Staging deploy commit..."
cd "$PAGES_REPO"
git add -A

if git diff --cached --quiet; then
  yellow "No changes to deploy. Working tree matches HEAD."
  exit 0
fi

git commit -m "deploy from portfolio-next@$SHA"

cyan "✓ Deploy staged in $PAGES_REPO"
echo
yellow "Review with:"
echo "    cd $PAGES_REPO && git diff HEAD~1 --stat"
echo
yellow "Publish with:"
echo "    cd $PAGES_REPO && git push origin main"
