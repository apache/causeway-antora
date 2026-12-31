# Antora agent skills Specification

## Purpose

Provide the reviewed workflow in fresh Antora source clones and keep local UI verification separate from publication.

## Requirements

### Requirement: Standalone Antora skill discovery

The Antora source repository SHALL include the reviewed skills, resources, standards, notices and revision lock as ordinary files.

#### Scenario: Start a fresh session

- **WHEN** Codex or Pi starts at the root of a fresh clone without global Causeway skills
- **THEN** each of the nine OpenSpec skills appears once and resolves to the local skill tree
- **AND** shared workflow and commit references resolve locally without a separate installation

#### Scenario: Repeat a pinned update

- **WHEN** a maintainer reapplies the locked source revision to a clean clone
- **THEN** all managed hashes and modes match the lock and the working tree stays clean

### Requirement: Antora verification and publishing boundaries

The repository SHALL keep its own verification instructions in `AGENTS.md` and limit adoption to the source repository.

#### Scenario: Choose relevant checks

- **WHEN** a contributor consults the local guidance
- **THEN** it distinguishes agent-only checks, Gulp UI preview, documentation rendering and intentional bundle packaging
- **AND** it identifies tool prerequisites, example diagnostics and commands that overwrite local outputs

#### Scenario: Adopt without publication

- **WHEN** the shared workflow is introduced
- **THEN** the tracked UI bundle, source assets, dependency files and existing build procedures remain unchanged
- **AND** no generated site or publishing branch is updated
