# Contributing
Read AGENTS.md, README.md and decision register. This is pre-production. Owner approval required for gameplay decisions and engine selection. Use a feature branch, focused conventional commits, and a PR with motivation, requirements/decisions, test evidence, documentation and platform/save impact. Never force-push, commit secrets or overwrite unrelated work. Report unrun tests. Check dependency and asset licenses. Project license not selected; no implied grant is made here.

Use the [source ownership map](docs/33-source-ownership.md) to select modules and owning specifications; update affected documentation, tests, and build imports together. [.github/CODEOWNERS](.github/CODEOWNERS) assigns repository ownership to @Hwchen99; required code-owner approval is a separate GitHub ruleset/branch-protection setting, not enabled by this file alone.

Prepare and review all feature-branch commits before opening a PR. Existing-PR corrections should be batched on a staging branch and fast-forwarded once; do not request CI repeatedly for each edited file. Do not force-push.


## Current baseline: v0.3.6 / PR22
Complete all affected documents, SVGs, code and tests on the feature branch; create the requested PR once. For an existing PR use one staged fast-forward update after review; configure same-PR workflow concurrency to cancel obsolete runs where supported. Never weaken tests or merge without owner approval. [v0.3.6 correction register](docs/35-recording-corrections.md). Historical sections preserve prior evidence and are not current requirements. Q377–380 and revised two-step Pass supersede earlier balance/confirmation descriptions; no new conversion gear or upgrade engine authorized.
