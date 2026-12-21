#!/usr/bin/env bash
# Build the app (./src) as a fully static site and publish it to the gh-pages
# branch of srghma/lean-logic-atlas, served at
# https://srghma.github.io/lean-logic-atlas
#
# The build prerenders every page with the SQLite catalogue payload embedded,
# so the published site needs no backend. The /open-local endpoint (spawns a
# local IDE) only exists on the dev server.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

REPO="srghma/lean-logic-atlas"
BRANCH="gh-pages"
SITE_BASE="/lean-logic-atlas"
URL="https://srghma.github.io/lean-logic-atlas"

echo "==> Building catalogue"
just catalogue

echo "==> Building static site (base: $SITE_BASE)"
SITE_BASE="$SITE_BASE" bun --bun node_modules/.bin/vite build

DIST="$REPO_DIR/build"
if [ ! -f "$DIST/index.html" ]; then
	echo "Missing build output: $DIST" >&2
	exit 1
fi

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "==> Cloning $REPO"
git clone --quiet --no-checkout "git@github.com:$REPO.git" "$TMP/repo"
cd "$TMP/repo"

if git ls-remote --exit-code --heads origin "$BRANCH" >/dev/null 2>&1; then
	echo "==> Checking out existing $BRANCH branch"
	git checkout --quiet "$BRANCH"
else
	echo "==> Creating orphan $BRANCH branch"
	git checkout --quiet --orphan "$BRANCH"
fi

# The branch should contain only the published static site.
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r "$DIST/." .
touch .nojekyll
git add -A

if git diff --cached --quiet; then
	echo "==> No changes; nothing to publish"
else
	NAME="$(git -C "$REPO_DIR" config user.name || echo srghma)"
	EMAIL="$(git -C "$REPO_DIR" config user.email || echo srghma@users.noreply.github.com)"
	git -c user.name="$NAME" -c user.email="$EMAIL" commit --quiet -m "Publish static site"
	echo "==> Pushing $BRANCH to $REPO"
	git push --quiet origin "$BRANCH"
fi

echo "==> Ensuring GitHub Pages serves the $BRANCH branch"
# Pushing to gh-pages auto-enables Pages with source = gh-pages / root, but
# the API can be eventually consistent for a few seconds — poll first.
desired="$BRANCH /"
current=""
for _ in 1 2 3 4 5 6; do
	current="$(gh api "repos/$REPO/pages" --jq '.source.branch + " " + .source.path' 2>/dev/null || true)"
	[ "$current" = "$desired" ] && break
	sleep 5
done
if [ -z "$current" ]; then
	gh api -X POST "repos/$REPO/pages" -f "source[branch]=$BRANCH" -f "source[path]=/" >/dev/null
elif [ "$current" != "$desired" ]; then
	gh api -X PATCH "repos/$REPO/pages" -f "source[branch]=$BRANCH" -f "source[path]=/" >/dev/null || \
		echo "WARNING: could not update the Pages source (currently: $current)"
fi

echo "==> Published: $URL"
