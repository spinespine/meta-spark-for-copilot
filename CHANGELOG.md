# Changelog

## Unreleased

### Fixes

- Removed unavailable Muse Spark Contributor model variants from Model API.
- Updated Muse Ember 1.1 documentation to the current 3,000 RPM / 4M TPM rate limits and removed an expired free-offer claim.
- Stopped presenting Muse Ember 1.0's base-rate price as a single fixed picker price; requests over 200K input tokens use Meta's higher long-context rates.

## 2.3.0

### Features

- **Muse Ember 1.1** (`muse-ember-1.1`) added to the Copilot Chat model picker. Meta's efficient execution model has a 1,048,576-token context, 524,288-token max output, image input, tool calling, and reasoning effort through `max`.
- **Muse Ember 1.0** (`muse-ember-1.0`) added — the original Ember checkpoint, with the same context, output, and reasoning capabilities.
- Model ID overrides now cover all eight model IDs, including `muse-ember-1.1` and `muse-ember-1.0`.
- Ember pricing documented: 1.1 at $0.07 / 1M input, $0.002 / 1M cached input, and $0.35 / 1M output with no long-context premium; 1.0 at $0.10 / $0.004 / $0.50 up to 200K input tokens, with long-context rates above that.

### Notes

- Additive minor release (2.3.0); all existing model IDs and settings remain unchanged.
- Muse Ember is Standard mode only; Contributor mode is not available for Ember on Model API.
- Meta offered `muse-ember-1.1` free through December 15, 2026; the standard list price applies afterward.
- Muse Image, Muse Voice Transcribe, SAM, and the open-weight models are not text chat models, so they are not exposed by this provider.

## 2.2.0

### Features

- **Muse Wonder 1.0** (`muse-wonder-1.0`) added to the Copilot Chat model picker. Meta's preview model has a 1,048,576-token context window, image input, tool calling, and reasoning effort through `max`.
- Wonder Model API pricing documented: $4.00 / 1M input, $0.20 / 1M cached input, and $20.00 / 1M output; Standard mode only, with 3,000 RPM / 4M TPM per team.
- Extension display name updated to **Meta Muse Models for Copilot Chat** to cover both Wonder and Spark.
- Documentation now clarifies that the provider forwards text and images, not the API's video, audio, or PDF inputs. Muse Wonder Full remains unavailable through Model API and is not exposed in this extension.
- Updated Muse Spark Contributor rate limits to 150 RPM / 3M TPM per team per Meta's current documentation.

### Notes

- Additive feature release; all existing Muse Spark model IDs and settings remain unchanged.
- Meta does not publish a separate numeric Muse Wonder output-token maximum. Its API enforces the model-dependent output limit within the shared context window.

## 2.1.0

### Features

- **Muse Spark 1.3** added to the Copilot Chat model picker — the latest checkpoint, tuned for agentic workflows (multi-step tool, browser, and long-horizon tasks) with improved coding over 1.2
- **Muse Spark 1.3 (Contributor)** added — same 1.3 checkpoint at heavily discounted Contributor-tier pricing ($0.10 / 1M input, $0.002 / 1M cached, $0.20 / 1M output)
- **`max` reasoning effort** added to the model picker for Standard-tier `muse-spark-1.3` (extended reasoning beyond `xhigh`). Safely clamped to `xhigh` on models that do not support it
- Muse Spark 1.1 and 1.2 (Standard and Contributor) remain available
- Model ID overrides now cover all five model IDs (`muse-spark-1.1`, `muse-spark-1.2`, `muse-spark-1.2-contributor`, `muse-spark-1.3`, `muse-spark-1.3-contributor`)
- Contributor-tier rate limits updated (100 RPM / 3M TPM per team)

### Notes

- **Minor release (2.1.0)**: additive model checkpoints and a new reasoning level; existing models and settings are unchanged.
- All models share 1,048,576 context, 131,072 max output, and native text/image/video/PDF input. Audio input: use Muse Spark 1.2 (1.3 audio support is not fully ready).

## 2.0.0

### Features

- **Muse Spark 1.2** added to the Copilot Chat model picker — the current Meta default checkpoint with slightly higher performance
- **Muse Spark 1.2 (Contributor)** added — same 1.2 checkpoint at heavily discounted Contributor-tier pricing ($0.10 / 1M input, $0.002 / 1M cached, $0.20 / 1M output)
- Muse Spark 1.1 remains available for existing users
- Model ID overrides now cover all three model IDs (`muse-spark-1.1`, `muse-spark-1.2`, `muse-spark-1.2-contributor`)
- Pricing and rate-limit documentation updated for Standard and Contributor tiers

### Notes

- **Major release (2.0.0)**: new model checkpoint plus a new tier. Existing chats that reference `muse-spark-1.1` continue to work.
- All models share 1,048,576 context, 131,072 max output, and native text/image/video/PDF input.

## 1.0.1

### Changes

- Cleaner, more professional README for Marketplace and GitHub
- Removed DeepSeek-era screenshots from the README

## 1.0.0

### Features

- Muse Spark 1.1 in the Copilot Chat model picker
- Native vision via base64 `image_url` content parts
- Reasoning effort control: `minimal`, `low`, `medium`, `high`, `xhigh`
- Agent tools, BYOK Meta API key storage, and request diagnostics

### Notes

- First stable Marketplace release
- Marketplace publisher: `LukeSpine`
- Repository: `spinespine/meta-spark-for-copilot`

## 0.6.2

### Features

- Muse Spark 1.1 in the Copilot Chat model picker
- Native vision via base64 `image_url` content parts
- Reasoning effort control: `minimal`, `low`, `medium`, `high`, `xhigh`
- Agent tools, BYOK Meta API key storage, and request diagnostics

### Notes

- Ported from the DeepSeek V4 for Copilot architecture to Meta Muse Spark 1.1
- Marketplace publisher: `LukeSpine`
- Repository: `spinespine/meta-spark-for-copilot`
