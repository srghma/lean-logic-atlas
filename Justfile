# Justfile for logic-projects

# Build the SQLite catalogue, run checks, then start the SQLite-backed web app
dev: catalogue
    bunx vitest run
    bun run check
    bun run dev

# Run tests only
test:
    bunx vitest run

# Type check
check-types:
    bun run check

# Run all checks against the SQLite catalogue
check: catalogue test check-types

# Full Lean pipeline: generate SQL, build SQLite DB, export JSON, validate
catalogue:
    lake build
    lake exe catalogue-creator

# Build the static site and publish it to the gh-pages branch
# (served at https://srghma.github.io/lean-logic-atlas)
publish:
    bash scripts/publish.sh
