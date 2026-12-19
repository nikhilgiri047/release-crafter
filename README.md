<div align="center">
  <img src="docs/banner.svg" alt="release-crafter banner" width="100%" />
</div>

<p align="center">
  <a href="https://github.com/nikhilgiri047/release-crafter/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/release-crafter/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/release-crafter/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/release-crafter?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <a href="https://github.com/nikhilgiri047/release-crafter/stargazers"><img src="https://img.shields.io/github/stars/nikhilgiri047/release-crafter?style=social" alt="GitHub stars" /></a>
</p>

<h3 align="center">Turn git history into polished release notes and changelogs in one command.</h3>

<p align="center">CLI tool that generates release notes and changelogs from git history with conventional commits, breaking-change detection, and multi-format output.</p>

<p align="center">
  <a href="#quick-start"><strong>Quick start</strong></a> &middot;
  <a href="#key-features"><strong>Features</strong></a> &middot;
  <a href="#how-it-works"><strong>How it works</strong></a> &middot;
  <a href="https://github.com/nikhilgiri047/release-crafter/discussions"><strong>Discussions</strong></a>
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="release-crafter dashboard" width="100%" />
</p>

## Why release-crafter?

Writing release notes by hand is slow and easy to get wrong. release-crafter reads git history, parses conventional commits, detects breaking changes, suggests the version bump, attributes contributors, and renders polished notes in five formats.

| | release-crafter | Typical alternative |
| --- | :---: | :---: |
| Release notes plus changelog plus version bump | Yes | One job each |
| Five output formats with templates | Yes | Markdown only |
| Zero runtime dependencies | Yes | Plugin-heavy toolchain |

## Who it's for

- Maintainers who publish regular releases
- Teams using conventional commits
- Release managers who need changelogs for every tag

## Key features

- Conventional commits parsing and automatic categorization
- Breaking-change detection with ! notation
- Version bump automation: major, minor, patch
- Multi-format output: Markdown, HTML, JSON, YAML, XML
- Three built-in templates: default, compact, detailed
- Contributor detection with stats
- Issue and PR number extraction
- Commit statistics and search; zero runtime dependencies

## Quick start

**Requirements:** Node.js 18+. Zero runtime dependencies.

```bash
npm install -g .
release-crafter generate
release-crafter generate --template compact
```

Structured release notes in the terminal grouped by type, with breaking changes at the top.

## Usage

```bash
release-crafter generate --format html --output notes.html
release-crafter generate --template detailed --since v1.0.0
```

## How it works

The analysis is deterministic and explainable. Core building blocks:

- Conventional commit grammar parsing
- Semantic version bump inference
- Commit categorization and contributor stats

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## Documentation

- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/release-crafter). See [LICENSE](LICENSE).
