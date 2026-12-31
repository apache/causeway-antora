# Antora adoption checks

Use a disposable clone of the Antora source at `983362d` with Git, Bash, Python 3, Codex and Pi.
Run checks at its root and discard the clone and temporary profiles afterwards.

## MT-1 — Standalone Antora skill discovery

**Given** fresh trusted profiles with no global Causeway skills, start each harness at the clone root.
**When** requesting `skills/list` for that directory after initializing `codex app-server`, compare the output with `{"type":"get_commands"}` from `pi --approve --mode rpc --no-session`.
**Then** each name from `ls .agents/skills/*/SKILL.md` appears once per harness with a local path.
Check the workflow and commit links in AGENTS.md.

Result:

## MT-2 — Repeat a pinned update

**Given** the [shared source](https://github.com/apache/causeway-agent-skills) at `55d9a3a451f65ca50c9bae48f88ee7e0e3ee1c59`, set `tool` to its absolute `scripts/sync.sh` path and `revision` to that ID.
**When** running `"$tool" --revision "$revision" --apply`, check `git status --porcelain`.
**Then** expect `Already up to date` and no changes.
Compare the 17 entries in .agents/upstream.lock with `shasum -a 256` and `git ls-files -s` and verify there are no managed links.

Result:

## MT-3 — Antora verification and publishing boundaries

**Given** a change to agent guidance alone, inspect AGENTS.md alongside gulpfile.js, preview.sh, site.yml and docs/check_examples.sh.
**When** selecting the checks, identify the outputs of Gulp preview, bundle packaging and site rendering, and inspect docs/examples.csv.
**Then** expect no UI build for this change, warnings about clearing build, public and target/site, and explicit checks for missing prerequisites and example diagnostics.
Confirm that a header alone exercises no examples.
Run `git diff --exit-code 97d687b HEAD -- . ':!.agents' ':!AGENTS.md' ':!openspec'` and expect no differences, including the tracked ZIP.
No publication is required.

Result:

## Recorded evidence

Codex 0.178.0 and Pi 1.6.1 each returned nine distinct local skills with isolated profiles.
No model was needed for discovery.
All hashes, Git modes and local links passed and the repeat application left a clean clone.
The baseline comparison found no unrelated file changes.
The Gulp task names and playbook inputs were checked statically.
The example list contained only a header and supplemental-ui was absent.
UI execution, packaging and site rendering are *unverified* and outside this agent-only change.
