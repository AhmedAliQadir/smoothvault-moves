#!/usr/bin/env bash
# Prepare (and optionally push) a deployment of site/ to the gh-pages branch, which GitHub Pages serves
# at https://smoothvaultmoves.co.uk. Pushing gh-pages = going live, so it only pushes with --push.
#
#   scripts/site/publish.sh          build, check, and commit site/ onto a local gh-pages worktree (no push)
#   scripts/site/publish.sh --push   ...then push it live (only with the client's approval)
set -euo pipefail
cd "$(dirname "$0")/../.."
ROOT=$PWD
WT="$ROOT/.gh-pages-worktree"

npm run --silent site:build
npm run --silent site:check

git fetch origin gh-pages
rm -rf "$WT"; git worktree prune
git worktree add --quiet "$WT" origin/gh-pages
git -C "$WT" checkout --quiet -B gh-pages origin/gh-pages
# Mirror site/ exactly (CNAME and .nojekyll live in site/ too).
find "$WT" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a "$ROOT/site/." "$WT/"
git -C "$WT" add -A
if git -C "$WT" diff --cached --quiet; then
  echo "Nothing to deploy: gh-pages already matches site/."
else
  git -C "$WT" commit --quiet -m "Deploy site/ from $(git rev-parse --short HEAD)"
  git -C "$WT" --no-pager show --stat --format='%h %s' HEAD | tail -n 25
  if [[ "${1:-}" == "--push" ]]; then
    git -C "$WT" push origin gh-pages
    echo "Pushed. GitHub Pages usually updates within a few minutes."
  else
    echo
    echo "Ready but NOT pushed. To go live (with approval):  git -C .gh-pages-worktree push origin gh-pages"
  fi
fi
