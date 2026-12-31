## Why

Contributors to the Causeway Antora UI need the same reviewed OpenSpec workflow as other Causeway repositories, with verification guidance for this UI bundle and its documentation.
Step 4c of [CAUSEWAY-4088](https://issues.apache.org/jira/browse/CAUSEWAY-4088) completes the planned consumer rollout.

## What Changes

- Adopt the pinned distribution in the Antora source repository on `master` for direct discovery by Codex and Pi.
- Add local `AGENTS.md` guidance for documentation checks, UI linting, preview, packaging and shared skill updates.
- Verify isolated discovery and an unchanged repeat application in a clean clone.

## Capabilities

### New Capabilities

- `antora-agent-skills` covers self-contained discovery, local verification and the boundary between source changes and publication.

### Modified Capabilities

None.

## Impact

OpenSpec remains optional.
Keep the tracked UI bundle, source assets, dependencies, build scripts and publishing branches unchanged.
