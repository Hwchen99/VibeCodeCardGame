# Contributing
Read AGENTS.md, README.md and decision register. This is pre-production. Owner approval required for gameplay decisions and engine selection. Use a feature branch, focused conventional commits, and a PR with motivation, requirements/decisions, test evidence, documentation and platform/save impact. Never force-push, commit secrets or overwrite unrelated work. Report unrun tests. Check dependency and asset licenses. Project license not selected; no implied grant is made here.

Use the [source ownership map](docs/33-source-ownership.md) to select modules and owning specifications; update affected documentation, tests, and build imports together. [.github/CODEOWNERS](.github/CODEOWNERS) assigns repository ownership to @Hwchen99; required code-owner approval is a separate GitHub ruleset/branch-protection setting, not enabled by this file alone.

Prepare and review all feature-branch commits before opening a PR. Existing-PR corrections should be batched on a staging branch and fast-forwarded once; do not request CI repeatedly for each edited file. Do not force-push.
