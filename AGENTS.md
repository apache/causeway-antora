# Apache Causeway Antora UI

Work from the source repository root.
Write Markdown prose with one sentence per source line.
Follow the [branch and commit conventions](.agents/standards/commit-messages.md).
Run applicable checks and report failures, skips and anything left unverified.
Check `git diff --check` and `git diff --cached --check`.
For agent instructions and OpenSpec documents alone, check formatting, links, command examples and local skill references without installing UI dependencies or regenerating the bundle.

## OpenSpec

OpenSpec is optional.
Use the OpenSpec CLI with the [local workflow](.agents/standards/openspec-workflow.md).
Start with `$openspec` for routing or `$openspec-oneshot` to run through archive.
Keep one active change per worktree.
By default have a second agent run `openspec-review` after implementation and before archive.
Commit the report separately and only push on request.
Run `openspec validate "<name>" --type change --strict` before archive and validate affected main specs after sync.
Keep the synced specs and archived change together.

## Maintaining shared skills

The [lock](.agents/upstream.lock) identifies the reviewed [shared source](https://github.com/apache/causeway-agent-skills).
Propose shared changes upstream and keep Antora guidance here.
Set `tool` to the absolute path of the reviewed checkout's `scripts/sync.sh` and `revision` to its full commit ID.
Preview with `"$tool" --revision "$revision"` from this root and review the plan.
Run `"$tool" --revision "$revision" --apply` and repeat the preview.
Keep the default layout without `--harness` and commit the managed files and lock together.
Leave generated publishing branches alone.

## UI changes

Use a separate shell for the legacy UI toolchain so OpenSpec keeps its own Node runtime.
The [Node version file](.nvmrc) selects Node 10.
In a disposable checkout with that runtime, use a compatible npm and Gulp CLI as described in the [README](README.adoc).
Run `npm ci` with the [lockfile](package-lock.json) to install the [project dependencies](package.json).
This replaces any existing node_modules directory.

- Run `gulp lint` for CSS and JavaScript and `gulp preview:build` to stage UI assets and render the sample pages under `public/`.
- For visual checks use `gulp preview` on a trusted network.
  The [Gulp configuration](gulpfile.js) binds to all interfaces on port 5252.
  Open `http://localhost:5252`, check the affected page and stop the server after testing.
- Reserve `gulp bundle` for intentional packaging.
  It removes `build/` and `public/` before linting and rebuilding, so even a failed run can remove the tracked [UI bundle](build/ui-bundle.zip).
  Use a disposable checkout and inspect the ZIP and Git diff before including any bundle change.

## Documentation changes

For changes under `docs/`, check AsciiDoc links, includes and example references.
Run `bash docs/check_examples.sh` with a `readlink` supporting `-f` and inspect its diagnostics.
The [checker](docs/check_examples.sh) can mask failures with its final directory change.
A header-only [example list](docs/examples.csv) means no comparisons ran.

For a local site render, check the [playbook](site.yml) against the available inputs first.
It reads `docs/` from the current checkout, uses the tracked ZIP and references `supplemental-ui/`, which is absent from the baseline.
Check availability of that directory, the Antora CLI and the `asciidoctor-plantuml` extension.
Report any missing prerequisites.
With the inputs available, run `antora site.yml` and inspect the rendered pages in `target/site/`.
The [preview helper](preview.sh) deletes that output directory first and also requires `serve` to start a local server.
Use it only when the existing output is disposable.
