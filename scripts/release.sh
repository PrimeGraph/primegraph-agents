#!/bin/sh
# Release the PrimeGraph agent plugin: tag the current commit of the default
# branch with the version its manifests carry and publish a GitHub release.
#
# Usage: sh scripts/release.sh
#
# The version is the one in package.json, which the generated manifests of every
# harness repeat; it is raised before the plugin is generated, never here.
# Every check that can fail runs before anything is pushed, so an already
# released version stops the script instead of tagging it twice.
#
# Requires the GitHub CLI (gh), signed in with the right to release here.

set -eu

REPO_ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$REPO_ROOT"

VERSION=$(node -p "require('./package.json').version")
TAG="v$VERSION"

# --- preflight --------------------------------------------------------------

DEFAULT_BRANCH=$(git symbolic-ref --quiet --short refs/remotes/origin/HEAD 2>/dev/null | sed 's#^origin/##' || true)
[ -n "$DEFAULT_BRANCH" ] || DEFAULT_BRANCH=main

CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "$DEFAULT_BRANCH" ]; then
  echo "release: on branch '$CURRENT_BRANCH', releases are cut from '$DEFAULT_BRANCH' only" >&2
  exit 1
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "release: the working tree is dirty, commit first" >&2
  git status --short >&2
  exit 1
fi

if git rev-parse --verify --quiet "refs/tags/$TAG" >/dev/null; then
  echo "release: tag $TAG already exists locally, raise the version first" >&2
  exit 1
fi

if [ -n "$(git ls-remote --tags origin "refs/tags/$TAG")" ]; then
  echo "release: tag $TAG already exists on origin, raise the version first" >&2
  exit 1
fi

git fetch --quiet origin "$DEFAULT_BRANCH"
if [ "$(git rev-parse HEAD)" != "$(git rev-parse "origin/$DEFAULT_BRANCH")" ]; then
  echo "release: HEAD and origin/$DEFAULT_BRANCH differ, pull or push first" >&2
  exit 1
fi

if ! command -v gh >/dev/null 2>&1; then
  echo "release: the GitHub CLI (gh) is not installed" >&2
  exit 1
fi

# --- checks -----------------------------------------------------------------

echo "release: preparing $TAG"
npm ci
npm run lint
npm run typecheck
npm test
npm run check

# --- tag, push, release -----------------------------------------------------

git tag -a "$TAG" -m "$TAG"
git push origin "$TAG"

if ! gh release create "$TAG" --title "$TAG" --generate-notes --verify-tag; then
  echo "release: $TAG is tagged and pushed but the GitHub release failed" >&2
  echo "release: fix the cause and run only 'gh release create $TAG --generate-notes'" >&2
  exit 1
fi

echo "release: released the plugin $VERSION ($TAG)"
