#!/bin/bash
# Unified file suggestion for Claude Code's @ file picker.
# One smart search: project files first, workspace fills gaps.
# @query    → search project, then workspace if sparse
# @~/path   → explicit home navigation
# @$HOME/   → explicit home navigation
# Absolute paths (@/etc/hosts) handled natively by Claude Code.

set -o pipefail

# ==============================================================================
# Input
# ==============================================================================

if [[ -n "$TEST_MODE" ]]; then
  query="$1"
  PROJECT_DIR="$2"
else
  query=$(jq -r '.query')
  PROJECT_DIR="${CLAUDE_PROJECT_DIR:-.}"
fi

query="${query//\*/}"
HOME_DIR="$HOME"
ABS_PROJECT=$(cd "$PROJECT_DIR" 2>/dev/null && pwd)

# ==============================================================================
# Excludes
# ==============================================================================

EXCLUDES=(
  .git node_modules vendor __pycache__ .venv .Trash .DS_Store
  dist build .next .bun worktrees .worktrees
  playwright-report test-results
)

GLOBAL_EXCLUDES=(
  Library Applications Movies Music Pictures
  System Volumes cores private opt
)

FD_EXCLUDES=()
for item in "${EXCLUDES[@]}"; do FD_EXCLUDES+=(--exclude "$item"); done

FD_GLOBAL_EXCLUDES=("${FD_EXCLUDES[@]}")
for item in "${GLOBAL_EXCLUDES[@]}"; do FD_GLOBAL_EXCLUDES+=(--exclude "$item"); done

# Resolve script path through any symlinks (Claude Code calls this from
# ~/.claude/file-suggestion.sh, a stow symlink into the repo).
SOURCE="${BASH_SOURCE[0]}"
while [ -L "$SOURCE" ]; do
  TARGET="$(readlink "$SOURCE")"
  case "$TARGET" in
    /*) SOURCE="$TARGET" ;;
    *) SOURCE="$(cd -P "$(dirname "$SOURCE")" && pwd)/$TARGET" ;;
  esac
done
DOTFILES_DIR="$(cd -P "$(dirname "$SOURCE")/../.." && pwd)"

if [[ -n "$FSG_WORKSPACE_DIRS" ]]; then
  IFS=':' read -ra WORKSPACE_DIRS <<< "$FSG_WORKSPACE_DIRS"
else
  WORKSPACE_DIRS=("${PROJECTS_FOLDER:-$HOME_DIR/Developer}" "$DOTFILES_DIR" "$HOME_DIR/conductor")
fi

EXCLUDE_RE='\.git|node_modules|vendor|__pycache__|\.venv|\.Trash|\.DS_Store|dist|build|\.next|\.bun|worktrees|\.worktrees|playwright-report|test-results'
GLOBAL_EXCLUDE_RE="$EXCLUDE_RE|Library|Applications|Movies|Music|Pictures|System|Volumes|cores|private|opt"

# ==============================================================================
# Helpers
# ==============================================================================

# One thread each: these lists are short, and starting more takes longer than searching.
fd() { command fd -j1 "$@"; }
fzf() { GOMAXPROCS=1 command fzf "$@"; }

strip_trailing_slash() { sed 's|/$||'; }

finalize() {
  awk -v lim="${1:-15}" '{ sub(/\/$/, ""); if (!seen[$0]++) { print; if (++n >= lim) exit } }'
}

expand_sparse() {
  local base_dir="$1"
  local -a lines=()
  while IFS= read -r line; do
    [[ -n "$line" ]] && lines+=("$line")
  done
  if [[ ${#lines[@]} -gt 0 && ${#lines[@]} -lt 5 ]]; then
    for path in "${lines[@]}"; do
      echo "$path"
      local full
      [[ "$path" == /* ]] && full="$path" || full="${base_dir%/}/${path}"
      full="${full%/}"
      if [[ -d "$full" ]]; then
        fd --hidden --max-depth 1 "${FD_EXCLUDES[@]}" "" "$full/" 2>/dev/null | while IFS= read -r child; do
          echo "${child#${base_dir%/}/}"
        done
      fi
    done
  else
    printf '%s\n' "${lines[@]}"
  fi
}

resolve_workspace_segment() {
  local segment="$1"
  for ws in "${WORKSPACE_DIRS[@]}"; do
    [[ -d "${ws}/${segment}" ]] && echo "${ws}/${segment}" && return 0
  done
  for ws in "${WORKSPACE_DIRS[@]}"; do
    [[ "$(basename "$ws")" == "$segment" && -d "$ws" ]] && echo "$ws" && return 0
  done
  # Fuzzy match: inline fd+fzf (avoids wait-in-subshell hang)
  local match
  for ws in "${WORKSPACE_DIRS[@]}"; do
    [[ -d "$ws" ]] || continue
    match=$(fd --max-depth 1 --type d "" "$ws" 2>/dev/null | fzf -i --filter="$segment" 2>/dev/null | head -1)
    if [[ -n "$match" ]]; then
      match="${match%/}"
      [[ -d "$match" ]] && echo "$match" && return 0
    fi
  done
  return 1
}

# ==============================================================================
# Data collection: git + transcripts (parallel, project-scoped)
# ==============================================================================

LISTS="${TMPDIR:-/tmp}/fsg-$UID${ABS_PROJECT//\//-}"
GIT_FILE="$LISTS.git"
TR_FILE="$LISTS.transcripts"

collect_git() {
  [[ -d "${ABS_PROJECT}/.git" ]] || return
  cd "$ABS_PROJECT" 2>/dev/null && {
    git diff --name-only HEAD~20 2>/dev/null || git diff --name-only HEAD 2>/dev/null
  } | sort -u
}

collect_transcripts() {
  local slug="${ABS_PROJECT//\//-}"
  local transcript_dir="$HOME_DIR/.claude/projects/${slug}"
  [[ -d "$transcript_dir" ]] || return
  find "$transcript_dir" -name '*.jsonl' -maxdepth 1 2>/dev/null \
    | xargs /bin/ls -t 2>/dev/null | head -5 | tr '\n' '\0' \
    | xargs -0 rg --no-config -oIN '"file_path":"[^"]*"' 2>/dev/null | sed 's/"file_path":"//;s/"//' | sort -u | while read -r fp; do
    [[ "$fp" == "${ABS_PROJECT}/"* ]] && echo "${fp#${ABS_PROJECT}/}"
  done
}

list_workspaces() {
  local ws
  for ws in "${WORKSPACE_DIRS[@]}"; do
    [[ -d "$ws" ]] && fd "$@" --max-depth 2 "${FD_GLOBAL_EXCLUDES[@]}" "" "$ws" 2>/dev/null &
  done
  wait
}

keep() {
  local file="$LISTS.$1"
  shift
  "$@" > "$file.$$" 2>/dev/null
  mv -f "$file.$$" "$file"
}

# Whether the list was made in the last <seconds>.
fresh() { [[ -n $(find "$LISTS.$1" -newermt "$2 seconds ago" 2>/dev/null) ]]; }

# The workspaces list holds two levels, so it changes only when a folder of the
# first level or an ignore file does.
collect_workspaces() {
  local list="$LISTS.workspaces"
  [[ -f "$list" ]] && fresh checked 5 && return
  : > "$LISTS.checked"
  [[ -f "$list" && -z $(find "${WORKSPACE_DIRS[@]}" -maxdepth 2 -newer "$list" \
    \( -name .gitignore -o -name .ignore -o -name .fdignore \) -print -quit 2>/dev/null
    find "${WORKSPACE_DIRS[@]}" -maxdepth 1 -type d -newer "$list" ! -name .git -print -quit 2>/dev/null) ]] && return
  keep workspaces list_workspaces
  touch -r "$LISTS.checked" "$list"
}

# What ranks a file higher: git changed it, an agent opened it, he visited it.
collect_ranks() {
  fresh ranks 60 && return
  keep git collect_git &
  keep transcripts collect_transcripts &
  keep visited zoxide query -l &
  wait
  : > "$LISTS.ranks"
}

# Claude Code runs this script once for each letter typed, so the letters of one
# search share these lists.
collect() {
  fresh all 5 && return
  keep project fd --hidden "${FD_EXCLUDES[@]}" "" "$ABS_PROJECT" &
  collect_workspaces &
  collect_ranks &
  wait
  : > "$LISTS.all"
}

# The project's files under one folder. A folder the project ignores is not in
# the project's list, so it is listed on its own.
list_project() {
  local dir="${1%/}/"
  awk -v dir="$dir" 'index($0, dir) == 1 && $0 != dir { print; found = 1 } END { exit !found }' "$LISTS.project" \
    || fd --hidden "${FD_EXCLUDES[@]}" "" "$dir" 2>/dev/null
}

# ==============================================================================
# Boost scorer
# ==============================================================================

boost_and_rank() {
  local base_dir="$1"
  local prefix="$2"
  local limit="${3:-15}"
  local query="$4"

  awk -v base="$base_dir" -v prefix="$prefix" -v query="$query" -v git_file="$GIT_FILE" -v tr_file="$TR_FILE" '
  BEGIN {
    rank = 0
    while ((getline line < git_file) > 0) { if (line != "") git_mod[line] = 1 }
    close(git_file)
    while ((getline line < tr_file) > 0) { if (line != "") tr_recent[line] = 1 }
    close(tr_file)
  }
  {
    path = $0; rel = path; is_local = 0
    if (base != "" && base != ".") {
      before = rel
      sub("^" base, "", rel)
      if (rel != before) { gsub(/^\/+/, "", rel); is_local = 1 }
    }
    if (rel == "") next

    clean = rel; sub(/\/$/, "", clean)
    rank++; score = 10000 - rank
    # Only a file or a folder whose own name holds the query moves up, so a
    # look-alike, or a file in a folder with that name, stays below the name.
    name = clean; sub(/.*\//, "", name)
    if (is_local && index(tolower(name), tolower(query))) {
      if (clean in git_mod) score += 500
      if (clean in tr_recent) score += 200
    }

    display = (is_local && prefix != "") ? prefix rel : rel
    printf "%d\t%s\n", score, display
  }' | sort -t$'\t' -k1,1rn | head -"$limit" | cut -f2-
}

# ==============================================================================
# Browse scorer: empty-pattern directory listing
# ==============================================================================

browse_rank() {
  local base_dir="$1"
  local prefix="$2"

  awk -v base="$base_dir" -v prefix="$prefix" -v git_file="$GIT_FILE" -v tr_file="$TR_FILE" '
  BEGIN {
    while ((getline line < git_file) > 0) { if (line != "") git_mod[line] = 1 }
    close(git_file)
    while ((getline line < tr_file) > 0) { if (line != "") tr_recent[line] = 1 }
    close(tr_file)
  }
  {
    path = $0; rel = path
    if (base != "" && base != ".") { sub("^" base, "", rel); gsub(/^\/+/, "", rel) }
    if (rel == "") next

    clean = rel; sub(/\/$/, "", clean)
    is_dir = (path ~ /\/$/) ? 1 : 0
    n = split(clean, parts, "/"); depth = n - 1
    score = 1000 - depth * 10
    if (is_dir) score += 200
    if (clean in git_mod) score += 100
    if (clean in tr_recent) score += 50

    display = (prefix != "") ? prefix rel : rel
    printf "%d\t%s\n", score, display
  }' | sort -t$'\t' -k1,1rn -k2,2 | head -15 | cut -f2-
}

# ==============================================================================
# Prefix search: Scope A: project-local directory prefixes
# Recursive fd under resolved local dir, depth-ranked shallowest-first,
# alphabetical tiebreak. Optional fzf filter on post-slash text.
# ==============================================================================

prefix_search() {
  local base_dir="$1"
  local pat="$2"
  local display_prefix="$3"

  [[ ! -d "$base_dir" ]] && return

  local candidates
  collect
  candidates=$(list_project "$base_dir")
  [[ -z "$candidates" ]] && return

  if [[ -n "$pat" ]]; then
    candidates=$(echo "$candidates" | fzf -i --filter="$pat" 2>/dev/null)
    [[ -z "$candidates" ]] && return
  fi

  echo "$candidates" | awk -v base="$base_dir" -v prefix="$display_prefix" '
  {
    rel = $0
    sub("^" base, "", rel)
    gsub(/^\/+/, "", rel)
    if (rel == "") next
    clean = rel; sub(/\/$/, "", clean)
    n = split(clean, parts, "/"); depth = n - 1
    printf "%d\t%s\t%s%s\n", depth, tolower(clean), prefix, rel
  }' | sort -t$'\t' -k1,1n -k2,2 | cut -f3- | head -15
}

# ==============================================================================
# Smart search: project first, workspace fills gaps
# ==============================================================================

smart_search() {
  local dir="$1"
  local pat="$2"
  local prefix="$3"

  [[ ! -d "$dir" ]] && return

  if [[ -z "$pat" ]]; then
    # Browse mode: ls -t for mtime sort (faster than fd+stat)
    /bin/ls -1tpA "$dir" 2>/dev/null \
      | grep -vE "^($EXCLUDE_RE)/?$" \
      | head -20 \
      | sed "s|^|${dir%/}/|" \
      | sed "s|^${ABS_PROJECT}/||" \
      | expand_sparse "$ABS_PROJECT" \
      | finalize
    # The next letter needs the lists, and this answer does not wait for them.
    collect < /dev/null > /dev/null 2>&1 &
    return
  fi

  # Pattern search
  if [[ "$dir" != "${ABS_PROJECT}"* ]]; then
    # Workspace search: shallow fd + fzf only (no project-specific boosts)
    fd --hidden --max-depth 3 "${FD_EXCLUDES[@]}" "" "$dir" 2>/dev/null \
      | fzf -i --filter="$pat" 2>/dev/null \
      | finalize
  else
    # Project search: local and workspace lists through one fzf pass
    collect
    {
      list_project "$dir"
      cat "$LISTS.workspaces"
      grep "^${HOME_DIR}/" "$LISTS.visited" | head -20
    } | fzf -i --filter="$pat" 2>/dev/null \
      | boost_and_rank "$dir" "$prefix" 15 "$pat" \
      | finalize
  fi
}

# ==============================================================================
# Home navigation: explicit @~/ queries
# ==============================================================================

home_search() {
  local dir="$1"
  local pat="$2"

  local hidden_flag=""
  [[ "$pat" == .* ]] && hidden_flag="--hidden"

  if [[ -z "$pat" ]]; then
    local ls_flag="-1tp"
    [[ -n "$hidden_flag" ]] && ls_flag="-1tpA"
    /bin/ls $ls_flag "$dir" 2>/dev/null \
      | grep -vE "^($GLOBAL_EXCLUDE_RE)/?$" \
      | head -15 \
      | sed "s|^|${dir%/}/|" \
      | strip_trailing_slash
  else
    local ls_hidden="-1"
    [[ -n "$hidden_flag" ]] && ls_hidden="-1A"
    {
      /bin/ls $ls_hidden "$dir" 2>/dev/null | sed "s|^|${dir%/}/|"
      if [[ -n "$hidden_flag" ]]; then
        list_workspaces --hidden
      else
        collect_workspaces
        cat "$LISTS.workspaces"
      fi
      zoxide query -l "$pat" 2>/dev/null | grep "^${HOME_DIR}/"
    } | fzf -i --filter="$pat" 2>/dev/null \
      | awk '{ sub(/\/$/, "") } !seen[$0]++' \
      | expand_sparse "$dir" \
      | finalize
  fi
}

# ==============================================================================
# Main
# ==============================================================================

if [[ "$query" =~ ^[~\$] ]]; then
  # Explicit home navigation: @~/ or @$HOME/
  [[ "$query" == "~" ]] && query="~/"
  [[ "$query" =~ ^~[^/] ]] && query="~/${query#\~}"

  expanded="${query/#\~/$HOME_DIR}"
  expanded=$(eval echo "$expanded" 2>/dev/null || echo "$expanded")

  search_dir="" pattern=""
  if [[ "$expanded" == */ ]]; then
    search_dir="$expanded"
  elif [[ "$expanded" == */* ]]; then
    search_dir="${expanded%/*}/"
    pattern="${expanded##*/}"
  else
    search_dir="$HOME_DIR/"
    pattern="$expanded"
  fi

  home_search "$search_dir" "$pattern"
else
  # Smart search: project first, workspace fills gaps
  cd "$ABS_PROJECT" 2>/dev/null || cd "$PROJECT_DIR" 2>/dev/null || exit 1

  search_dir="" pattern="" local_prefix=""
  if [[ "$query" == */ ]]; then
    search_dir="${ABS_PROJECT}/${query}"
    local_prefix="$query"
  elif [[ "$query" == */* ]]; then
    search_dir="${ABS_PROJECT}/${query%/*}/"
    pattern="${query##*/}"
    local_prefix="${query%/*}/"
  else
    search_dir="$ABS_PROJECT"
    pattern="$query"
  fi

  # Scope A: local directory prefix → scoped results first, fallback fills
  if [[ "$query" == */* ]] && [[ -d "$search_dir" ]] && [[ "$search_dir" == "${ABS_PROJECT}"/* ]]; then
    found=$(prefix_search "$search_dir" "$pattern" "$local_prefix" | finalize 15)
    if (( $(grep -c . <<< "$found") >= 15 )); then
      echo "$found"
    else
      { echo "$found"; smart_search "$search_dir" "$pattern" "$local_prefix"; } | grep . | finalize 15
    fi
  else
    # Workspace fallback: resolve first path segment against workspace dirs
    if [[ ! -d "$search_dir" && "$query" == */* ]]; then
      first_seg="${query%%/*}"
      rest="${query#*/}"
      resolved=$(resolve_workspace_segment "$first_seg")
      if [[ -n "$resolved" ]]; then
        if [[ -z "$rest" || "$rest" == */ ]]; then
          search_dir="${resolved}/${rest}"
          local_prefix=""
        elif [[ "$rest" == */* ]]; then
          search_dir="${resolved}/$(dirname "$rest")/"
          pattern="$(basename "$rest")"
          local_prefix="${resolved}/$(dirname "$rest")/"
        else
          search_dir="${resolved}/"
          pattern="$rest"
          local_prefix="${resolved}/"
        fi
      fi
    fi

    smart_search "$search_dir" "$pattern" "$local_prefix"
  fi
fi

exit 0
