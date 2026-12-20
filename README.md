# release-crafter

> **Most release tools write one format. release-crafter writes five.**

CLI tool that generates release notes and changelogs from git history with conventional commits, breaking-change detection, and multi-format output. Zero dependencies. Runs entirely offline.

**Who it's for:** maintainers who publish regular releases, teams using conventional commits, and release managers who need changelogs for every tag.

<p align="center">
  <a href="https://github.com/nikhilgiri047/release-crafter/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/release-crafter/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/release-crafter/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/release-crafter?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/dependencies-zero-0ea5e9" alt="Zero dependencies" />
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="release-crafter dashboard: release notes preview and changelog generator" width="100%" />
</p>

### The 5 output formats

Generate your release notes and receive:

- **Markdown** — for GitHub releases
- **HTML** — for web pages
- **JSON** — for API consumption
- **YAML** — for config files
- **XML** — for CI/CD pipelines

### What you'll get

Generate release notes and receive:

- **Conventional commits parsing** — and automatic categorization
- **Breaking-change detection** — with ! notation
- **Version bump automation** — major, minor, patch
- **Multi-format output** — Markdown, HTML, JSON, YAML, XML
- **Three built-in templates** — default, compact, detailed
- **Contributor detection** — with stats
- **Issue and PR number extraction**
- **Commit statistics and search**
- **Zero runtime dependencies**

## Contents

- [Why release-crafter?](#why-release-crafter)
- [Key features](#key-features)
- [Quick start](#quick-start)
- [Example output](#example-output)
- [The 5 output formats](#the-5-output-formats)
- [How it works](#how-it-works)
- [API](#api)
- [Dashboard](#dashboard)
- [Limitations](#limitations)
- [Documentation](#documentation)
- [FAQ](#faq)
- [Getting help](#getting-help)
- [Contributing](#contributing)
- [License](#license)
- [Roadmap](#roadmap)

## Why release-crafter?

Writing release notes by hand is slow and easy to get wrong. release-crafter reads git history, parses conventional commits, detects breaking changes, suggests the version bump, attributes contributors, and renders polished notes in five formats.

| | release-crafter | Typical alternative |
| --- | :---: | :---: |
| Release notes plus changelog plus version bump | Yes | One job each |
| Five output formats with templates | Yes | Markdown only |
| Zero runtime dependencies | Yes | Plugin-heavy toolchain |
| Contributor detection with stats | Yes | Manual |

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

1. Install globally:

   ```bash
   npm install -g .
   ```

2. Generate release notes:

   ```bash
   release-crafter generate
   ```

3. Use a template:

   ```bash
   release-crafter generate --template compact
   ```

4. Output as HTML:

   ```bash
   release-crafter generate --format html --output notes.html
   ```

## Example output

```
release-crafter v1.0.0
Repository: my-project
Commits: 47 (since v0.9.0)
Contributors: 3

Version bump: minor (new features added)

## [1.1.0] - 2024-01-15

### Breaking Changes
- **api**: remove deprecated /v1 endpoint (#42)

### Features
- **auth**: add OAuth2 support (#38)
- **ui**: add dark mode toggle (#35)

### Bug Fixes
- **core**: fix memory leak in scanner (#40)
- **cli**: fix parsing of --format flag (#39)

### Contributors
- @alice (24 commits)
- @bob (15 commits)
- @carol (8 commits)
```

## The 5 output formats

**Markdown** — for GitHub releases and changelogs. Clean, readable, with sections and links.

**HTML** — for web pages and documentation. Styled, with navigation and search.

**JSON** — for API consumption and CI/CD. Structured data with all commit details.

**YAML** — for config files and automation. Human-readable structured format.

**XML** — for CI/CD pipelines and enterprise tools. Machine-readable with schema.

## How it works

The analysis is deterministic and explainable. Core building blocks:

- Conventional commit grammar parsing
- Semantic version bump inference
- Commit categorization and contributor stats
- Multi-format template rendering

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## API

```js
import { generate, parseCommits, bumpVersion, renderFormat } from 'release-crafter';

const notes = generate({ since: 'v1.0.0', template: 'default' });
console.log(notes.markdown, notes.version);

const commits = parseCommits('git log');
console.log(commits.features, commits.fixes, commits.breaking);

const bump = bumpVersion(commits);
console.log(bump.type, bump.from, bump.to);

const html = renderFormat(notes, 'html');
console.log(html.length);
```

Advanced helpers are available on the same instance: `getContributors, getStats, getIssues, getPRs`.

## Dashboard

The local dashboard (`ui/dashboard.html`) shows the release notes preview and changelog generator. It supports light and dark themes. It runs fully offline: no CDNs, no network calls.

## Limitations

- Input must be a git repository with conventional commits.
- Breaking-change detection uses ! notation; other conventions are not supported.
- Version bump follows semver; custom versioning schemes are not supported.
- The dashboard shows sample data; generate your own notes to see real output.

## Documentation

- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## FAQ

**Does it run in a browser?** The dashboard is plain HTML/CSS/JS and works offline. The release-crafter engine runs on Node.js.

**Can I use it in CI?** Yes. Call the generate command in a GitHub Action and publish the output.

**Does it send data anywhere?** No. All computation runs on your machine.

**Why not just use standard-version?** standard-version is plugin-heavy. release-crafter has zero dependencies and five output formats.

## Getting help

- Open an [issue](https://github.com/nikhilgiri047/release-crafter/issues) for bugs or feature requests.
- Start a [discussion](https://github.com/nikhilgiri047/release-crafter/discussions) for questions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability privately.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

```bash
npm install
npm test
```

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/release-crafter). See [LICENSE](LICENSE). This project is free to use, modify, and distribute.

## Roadmap

- [ ] GitHub Action for automated release notes
- [ ] More templates (Keep a Changelog, Angular)
- [ ] VS Code extension with inline preview
- [ ] More output formats (RST, AsciiDoc)

## Star this repo

If release-crafter helps you write release notes, please star the repo. It helps others discover the project.

## Star history

<p align="center">
  <a href="https://star-history.com/#nikhilgiri047/release-crafter&Date"><img src="https://api.star-history.com/svg?repos=nikhilgiri047/release-crafter&type=Date" alt="Star history chart" width="600" /></a>
</p>
