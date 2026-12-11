# Build & Versioning Guide

This document explains how to build the extension and how versioning works. The current Muse Wonder, Muse Spark, and Muse Ember release ships as **2.3.0** (minor).

## Prerequisites

- Node.js 24+ (see `.nvmrc`)
- npm

## Build

```bash
npm install          # install dependencies
npm run compile      # clean + TypeScript compile to out/
npm run lint         # oxlint
npm run format       # oxfmt (writes changes to src/)
npm run format:check # oxfmt (check only)
```

To run the extension in development, press `F5` in VS Code to launch the Extension Host (this runs the `watch` task first).

### Package a VSIX

```bash
npm run package
```

What happens:

1. `vscode:prepublish` runs `scripts/prepare-marketplace-readme.sh`, which strips the `<!-- marketplace-readme:remove -->` block from `README.md` into `dist/README.marketplace.md`.
2. `@vscode/vsce` packages the extension into `dist/meta-spark-for-copilot-<version>.vsix`.

Install the result locally from the Extension Host via **Extensions: Install from VSIX...**.

## Publishing

### VS Code Marketplace

```bash
npm exec -- vsce publish --packagePath dist/meta-spark-for-copilot-<version>.vsix --skip-duplicate
```

Requires `VSCE_PAT` (Personal Access Token) for publisher `LukeSpine`.

### Open VSX

```bash
npm exec -- ovsx publish --skip-duplicate dist/meta-spark-for-copilot-<version>.vsix
```

Requires `OVSX_PAT`.

## Versioning (SemVer)

Versioning is manual. The extension version lives in `package.json` (`version`). Bump decisions:

| Change kind | Version bump |
| --- | --- |
| Breaking (settings, existing model IDs, request contract) | **Major** (e.g. `2.2.0` → `3.0.0`) |
| Additive feature (new model, tier, capability) | Minor (e.g. `2.2.0` → `2.3.0`) |
| Bug fix / docs | Patch (e.g. `2.2.0` → `2.2.1`) |

### Release flow (manual)

1. Bump `version` in `package.json`.
2. Add a `## <version>` entry to `CHANGELOG.md` describing the changes.
3. Build and verify: `npm ci`, `npm run lint`, `npm run package`.
4. Publish the VSIX from `dist/` to the VS Code Marketplace and Open VSX:

   ```bash
   npm exec -- vsce publish --packagePath dist/meta-spark-for-copilot-<version>.vsix --skip-duplicate
   npm exec -- ovsx publish --skip-duplicate dist/meta-spark-for-copilot-<version>.vsix
   ```

5. Create a GitHub Release for the tag, e.g.:

   ```bash
   git add -A
   git commit -m "release: <version>"
   git tag v<version>
   git push origin main --tags
   ```

   Then attach the `.vsix` to the matching GitHub Release.

### This release

Muse Ember 1.1 and 1.0 ship as **2.3.0** (minor): they add the `muse-ember-1.1` and `muse-ember-1.0` model IDs without changing existing model IDs or settings.

## When to bump major

Treat the major version as a user-facing signal for breaking changes:

- Breaking changes to settings, existing model IDs, or the request/response contract

Adding a model checkpoint, tier, or capability without changing existing behavior is additive and normally bumps the minor version. If a release also introduces a breaking change, bump major.
