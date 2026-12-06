# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- Migrated from legacy Travis CI, Bower, ESLint 3, JSCS, and UglifyJS to GitHub Actions (Node 20/22/24 LTS), npm, ESLint flat config, Prettier, Terser, and modern QUnit.
- Adopted hardened SHA-pinned GitHub Actions workflows, grouped Dependabot updates with release cooldowns, and unattended minor/patch Dependabot auto-merge.
- Standardized `Makefile` targets, `.pre-commit-config.yaml`, and `README.md` header.
- Updated Jison grammar integration (`grammar.yy` / `grammar.parse`) for Jison `0.4.18`.
