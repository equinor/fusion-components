#!/usr/bin/env bash
set -euo pipefail

# Atomically updates the orphan `gh-pages` branch without clobbering concurrent PR previews.
# Usage:
#   gh-pages-sync.sh publish-main <docs-dir> <baselines-dir>
#   gh-pages-sync.sh publish-pr <pr-number> <docs-dir> <review-dir>
#   gh-pages-sync.sh cleanup-pr <pr-number>

MODE="${1:?Missing mode (publish-main | publish-pr | cleanup-pr)}"
REMOTE="${GH_PAGES_REMOTE:-origin}"
BRANCH="${GH_PAGES_BRANCH:-gh-pages}"
MAX_ATTEMPTS="${GH_PAGES_MAX_ATTEMPTS:-5}"

TMP_DIR="$(mktemp -d)"
cleanup_tmp() {
  rm -rf "${TMP_DIR}"
}
trap cleanup_tmp EXIT

REMOTE_URL="$(git remote get-url "${REMOTE}")"

run_sync() {
  local work_dir="${TMP_DIR}/site"
  rm -rf "${work_dir}"
  mkdir -p "${work_dir}"

  git -C "${work_dir}" init -q
  git -C "${work_dir}" config user.name "github-actions[bot]"
  git -C "${work_dir}" config user.email "41898282+github-actions[bot]@users.noreply.github.com"
  git -C "${work_dir}" remote add origin "${REMOTE_URL}"

  # Inherit local HTTP auth headers (for example actions/checkout@v4 GITHUB_TOKEN extraheader).
  while IFS= read -r cfg_line; do
    cfg_key="${cfg_line%% *}"
    cfg_val="${cfg_line#* }"
    if [ -n "${cfg_key}" ] && [ -n "${cfg_val}" ]; then
      git -C "${work_dir}" config "${cfg_key}" "${cfg_val}"
    fi
  done < <(git config --local --get-regexp '^http\..*\.extraheader$' 2>/dev/null || true)

  if git -C "${work_dir}" fetch -q --depth=1 origin "${BRANCH}" 2>/dev/null; then
    git -C "${work_dir}" checkout -q -B "${BRANCH}" FETCH_HEAD
  else
    git -C "${work_dir}" checkout -q --orphan "${BRANCH}"
  fi

  local commit_msg=""

  case "${MODE}" in
    publish-main)
      local docs_dir="${2:?Missing docs-dir}"
      local baselines_dir="${3:?Missing baselines-dir}"

      # Remove everything except .git and previews/ so active PR previews remain intact.
      find "${work_dir}" -mindepth 1 -maxdepth 1 ! -name '.git' ! -name 'previews' -exec rm -rf {} +
      cp -R "${docs_dir}/." "${work_dir}/"
      mkdir -p "${work_dir}/baselines"
      cp -R "${baselines_dir}/." "${work_dir}/baselines/"
      touch "${work_dir}/.nojekyll"
      commit_msg="docs: deploy main docs and visual baselines"
      ;;

    publish-pr)
      local pr_number="${2:?Missing pr-number}"
      local docs_dir="${3:?Missing docs-dir}"
      local review_dir="${4:?Missing review-dir}"
      local target="${work_dir}/previews/pr-${pr_number}"

      rm -rf "${target}"
      mkdir -p "${target}/review"
      cp -R "${docs_dir}/." "${target}/"
      cp -R "${review_dir}/." "${target}/review/"
      touch "${work_dir}/.nojekyll"
      commit_msg="chore(visual): publish preview and review cockpit for PR #${pr_number}"
      ;;

    cleanup-pr)
      local pr_number="${2:?Missing pr-number}"
      local target="${work_dir}/previews/pr-${pr_number}"

      if [ ! -d "${target}" ]; then
        echo "No preview directory found for PR #${pr_number}; nothing to clean up."
        return 0
      fi
      rm -rf "${target}"
      touch "${work_dir}/.nojekyll"
      commit_msg="chore(visual): remove preview for closed PR #${pr_number}"
      ;;

    *)
      echo "Unknown mode: ${MODE}" >&2
      return 1
      ;;
  esac

  git -C "${work_dir}" add -A
  if git -C "${work_dir}" diff --cached --quiet; then
    echo "No changes to publish on ${BRANCH}."
    return 0
  fi

  git -C "${work_dir}" commit -q -m "${commit_msg}"
  git -C "${work_dir}" push -q origin "HEAD:${BRANCH}"
}

attempt=1
while [ "${attempt}" -le "${MAX_ATTEMPTS}" ]; do
  if run_sync "$@"; then
    echo "Successfully synced ${BRANCH} (${MODE})."
    exit 0
  fi

  if [ "${attempt}" -eq "${MAX_ATTEMPTS}" ]; then
    echo "Failed to sync ${BRANCH} after ${MAX_ATTEMPTS} attempts." >&2
    exit 1
  fi

  sleep_secs=$((attempt * 2))
  echo "Push to ${BRANCH} failed (attempt ${attempt}/${MAX_ATTEMPTS}); retrying in ${sleep_secs}s..."
  sleep "${sleep_secs}"
  attempt=$((attempt + 1))
done
