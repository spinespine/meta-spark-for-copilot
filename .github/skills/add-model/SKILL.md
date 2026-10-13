---
name: add-model
description: Add or update a Meta Muse model or tier in this VS Code Copilot Chat provider, including model metadata, API ID overrides, localization, documentation, packaging, and release checks. Use when changing the model picker catalog or adding a checkpoint/capability/tier.
---

# Add a model to Meta Muse Models for Copilot

Use this skill when adding a model checkpoint, a pricing-tier variant (such as Contributor), or changing an existing model's advertised capabilities. Treat the API's published model specification and pricing as authoritative; do not infer values from an adjacent model. Preserve existing model IDs and behavior unless the requested change explicitly requires a breaking change.

## Repository map and data flow

- `src/consts.ts` — `MODELS`, the source-of-truth picker catalog. The provider in `src/provider/index.ts` maps this array through `toChatInfo` in `src/provider/models.ts`.
- `src/types.ts` — `ModelDefinition`, its capabilities, token limits, pricing types, and optional `supportsMaxReasoningEffort`.
- `src/provider/request.ts` — resolves the model definition by the VS Code model ID, applies API ID overrides, selects tools, and conditionally sends `reasoning_effort`.
- `package.json` — contributes `meta-spark-copilot.modelIdOverrides`. Its `additionalProperties: false` schema means every supported model key must be declared.
- `src/i18n.ts` — English and Simplified Chinese picker detail/tooltip translations. `toChatInfo` strips the `muse-spark-` prefix only for Spark IDs; for other IDs it uses the full ID. It then looks up `model.<derived-id>.detail` and `model.<derived-id>.tooltip`; missing translations fall back to `detail` in `src/consts.ts`.
- `README.md` and `README.zh-cn.md` — public feature, model, pricing, setup, and build documentation.
- `resources/walkthrough/` and `package.nls*.json` — getting-started content and localized manifest labels/descriptions.
- `CHANGELOG.md` and `docs/RELEASE.md` — release notes, build, and versioning guidance.

`src/provider/replay/consts.ts` derives replay marker prefixes from `MODELS`; it normally needs no model-specific edit. Search for the ID, model name, tier, and capability terms before concluding no other hard-coded references exist. Ignore generated `out/` and `dist/` files when editing; they are build outputs.

Current availability note: Meta Model API exposes Muse Wonder as `muse-wonder-1.0`. Muse Wonder Full is subscription-only in Muse Code and is **not** available through Model API; do not add it to this provider's default picker unless Meta publishes a supported API model ID and availability.

## Procedure

### 1. Verify the model contract

Before coding, confirm from Meta's current API docs or other authoritative project-provided source:

- Exact API model ID, display name, checkpoint/version, and tier name.
- Input and output token limits.
- Supported modalities (especially image input), tool/function calling, and reasoning parameter/effort levels.
- Pricing for input, cached input, and output, currency, price category, and any tier-specific training/privacy or rate-limit caveats.
- Whether the API model ID differs from the stable ID this extension should expose.

Do not advertise a capability, reasoning level, limit, or price without verification. Keep user-facing claims consistent with the source and distinguish known limitations from assumptions.

### 2. Add the catalog entry

Add a `ModelDefinition` to `MODELS` in `src/consts.ts`:

- Use a unique, stable extension-facing `id` (normally `muse-spark-<checkpoint>` with a tier suffix when needed) and a clear `name`. The `id` is also used to find model metadata at request time and to look up its override setting.
- Set `family`, `version`, `detail`, `maxInputTokens`, and `maxOutputTokens` to verified values.
- Set `capabilities.toolCalling`, `imageInput`, and `thinking` to actual supported behavior. `toolCalling` can be a boolean or the provider's supported tool limit; reuse `META_TOOLS_LIMIT` only when appropriate.
- Add verified USD `pricing` (`input`, `cachedInput`, `output`) and `priceCategory` when known. Omitting pricing is preferable to inventing it.
- Set `supportsMaxReasoningEffort: true` only for models that truly support `max`. `src/provider/request.ts` clamps `max` to `xhigh` for models without this flag. `thinking: true` exposes the reasoning-effort picker and sends reasoning effort in requests.
- `requiresThinkingParam` is present in `ModelDefinition` but currently has no consumer; do not assume it changes request behavior. Search its usages before changing or relying on it.

For a tier variant, verify which attributes are shared and which differ (API ID, price, privacy/training terms, limits, and supported reasoning levels). Do not grant a capability just because another tier of the same checkpoint has it.

### 3. Register the API ID override

For each new extension-facing model ID, update `package.json` at `contributes.configuration.properties["meta-spark-copilot.modelIdOverrides"]`:

1. Add its default mapping under `default` (official API model ID by default).
2. Add a matching named entry under `properties` with the localized description token.

Add that token to both `package.nls.json` and `package.nls.zh-cn.json`. Keep the extension-facing `MODELS[].id` stable; `getApiModelId()` in `src/config.ts` maps that ID to the configurable API ID at request time. Do not add IDs to `src/config.ts` unless its behavior actually needs to change.

### 4. Localize and document the model

- Add `model.<derived-id>.detail` and `model.<derived-id>.tooltip` to **both** the `zh` and `en` dictionaries in `src/i18n.ts`. Match `resolveModelText()` in `src/provider/models.ts`: strip `muse-spark-` only for Spark IDs (for example `muse-spark-1.3` uses `model.1.3.*`); other model IDs use the full ID (for example `muse-wonder-1.0` uses `model.muse-wonder-1.0.*`). Mention only verified capabilities and caveats. The base `detail` in `src/consts.ts` is the fallback.
- Update `README.md` and `README.zh-cn.md`: supported model/tier list, latest/default model wording if it changed, token limits/modalities/reasoning behavior, pricing and tier caveats, and any affected installation or usage example. Keep English and Chinese content aligned.
- Update walkthrough copy in `resources/walkthrough/set-api-key.md`, `set-api-key.nls.zh-cn.md`, `show-models.md`, and `show-models.nls.zh-cn.md` if it names a particular latest model or enumerates available models.
- Update `package.json` display name, description, keywords, or related marketplace metadata if the advertised model lineup has materially changed. Keep localized manifest values synchronized in `package.nls*.json` where applicable.
- Add a new top entry to `CHANGELOG.md` when preparing a release. Update version-specific statements in `docs/RELEASE.md` when cutting a release. Do not rewrite historical changelog entries.
- Update screenshots only if the model picker/UI shown in them is materially stale.

The Marketplace README is generated from `README.md`; do not edit `dist/README.marketplace.md` by hand.

### 5. Check for other model-specific behavior

Search the repository for existing model IDs, checkpoint strings, and tier names. In particular check:

- Reasoning restrictions or model-specific branches such as the `max` effort clamp in `src/provider/request.ts`.
- Model ID override schema/defaults and its translations.
- User-facing README, walkthrough, package metadata, and release docs.
- Tests or fixtures if any have been added. The current package scripts do not define a test command; do not claim tests passed if none exist.

Avoid unrelated refactors. Add or update tests if the repository has acquired a relevant test framework or the change introduces logic that can be tested independently.

### 6. Build and validate

Use the repository's Node version (`.nvmrc`, currently Node 24+) and npm:

```sh
npm ci
npm run compile
npm run lint
npm run format:check
npm run package
```

- `npm run compile` cleans `out/` and runs TypeScript compilation.
- `npm run lint` runs oxlint; `npm run format:check` checks formatting. If formatting is needed, `npm run format` writes formatting changes under `src/`; review its diff.
- `npm run package` invokes `vscode:prepublish`, which runs `scripts/prepare-marketplace-readme.sh` and compiles, then creates the VSIX in `dist/`. Packaging validates the package manifest and generated Marketplace README.
- For behavior verification, press `F5` (the configured task starts the TypeScript watch build and Extension Host). Confirm the model appears under Meta, has the expected display name and capabilities, works with the configured API ID, and supports its advertised reasoning, image, and tool behavior. Use a real API key only in the local Extension Host; never put secrets in source, docs, logs, or this skill.

There is no configured automated test script at present. Report the exact checks run and any manual checks not performed.

## Release/version note

Model/tier additions are normally additive feature releases, but `docs/RELEASE.md` currently conflicts: its SemVer table says a new checkpoint/tier is a minor change, while its “When to bump major” bullets say a new checkpoint family or pricing tier is major. Resolve this with the maintainer for each release and keep the release guide, README versioning text, `package.json` version, and changelog consistent. Do not silently make a breaking version bump or change stable model IDs.
