# Prior Art and Gap Analysis: release-crafter

release-crafter sits next to established tools in this space. This page describes what common
alternatives cover and where release-crafter adds value.

## Capability comparison

| Capability | release-crafter | Typical alternative |
| --- | :---: | :---: |
| Release notes plus changelog plus version bump | Yes | One job each |
| Five output formats with templates | Yes | Markdown only |
| Zero runtime dependencies | Yes | Plugin-heavy toolchain |

## The gap this project closes

Writing release notes by hand is slow and easy to get wrong. release-crafter reads git history, parses conventional commits, detects breaking changes, suggests the version bump, attributes contributors, and renders polished notes in five formats.

## What is intentionally out of scope

- No hosted service, user accounts, or cloud sync.
- No telemetry: all analysis runs locally on your machine.
- Input formats and languages are limited to those listed in the README.

## Status

This gap analysis is reviewed with each release. Comments and corrections are welcome in
[Discussions](https://github.com/nikhilgiri047/release-crafter/discussions).
