#!/usr/bin/env bash
# Vercel "Ignored Build Step": exit 0 skips the deployment, exit 1 builds it.
# The web build is for main and the Ask Penny (PAY-86) branches only; other branches are
# tested on phones.
case "${VERCEL_GIT_COMMIT_REF:-}" in
  main|feature/PAY-86*) echo "Building $VERCEL_GIT_COMMIT_REF"; exit 1 ;;
  *) echo "Skipping the web build for ${VERCEL_GIT_COMMIT_REF:-this branch}"; exit 0 ;;
esac
