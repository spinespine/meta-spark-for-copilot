import { META_TOOLS_LIMIT } from './provider/tools/consts';
import type { ModelDefinition } from './types';

export const CONFIG_SECTION = 'meta-spark-copilot';

export const EXTERNAL_URLS = {
	meta: {
		apiKeys: 'https://dev.meta.ai/',
		usage: 'https://dev.meta.ai/',
		status: 'https://dev.meta.ai/status',
	},
} as const;

export const SHOW_LOGS_URI_PATH = '/showLogs';
export const CONFIGURE_API_KEY_URI_PATH = '/setApiKey';
export const SET_VISION_MODEL_URI_PATH = '/setVisionModel';

export const LANGUAGE_MODEL_CHAT_SYSTEM_ROLE = 3;

export const API_KEY_SECRET = 'meta-spark.apiKey';
export const WELCOME_SHOWN_KEY = 'meta-spark.welcomeShown';
export const WALKTHROUGH_ID = 'LukeSpine.meta-spark-for-copilot#metaGettingStarted';

export const MODELS: ModelDefinition[] = [
	{
		id: 'muse-wonder-1.0',
		name: 'Muse Wonder',
		family: 'meta',
		version: '1.0',
		detail: 'Frontier coding and agentic work, 1M context',
		maxInputTokens: 1048576,
		// Meta documents a 1,048,576-token shared context window but no separate
		// Wonder output maximum. VS Code requires a numeric output limit; the API
		// enforces its actual model-dependent maximum (and shared context budget).
		maxOutputTokens: 1048576,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		supportsMaxReasoningEffort: true,
		pricing: {
			USD: { input: 4.0, cachedInput: 0.2, output: 20.0 },
		},
		priceCategory: 'high',
	},
	{
		id: 'muse-spark-1.3',
		name: 'Muse Spark 1.3',
		family: 'meta',
		version: '1.3',
		detail: 'Agentic coding, 1M context, native vision',
		maxInputTokens: 1048576,
		maxOutputTokens: 131072,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		supportsMaxReasoningEffort: true,
		pricing: {
			USD: { input: 1.25, cachedInput: 0.15, output: 4.25 },
		},
		priceCategory: 'low',
	},
	{
		id: 'muse-spark-1.3-contributor',
		name: 'Muse Spark 1.3 (Contributor)',
		family: 'meta',
		version: '1.3',
		detail: 'Discounted tier, 1M context, native vision',
		maxInputTokens: 1048576,
		maxOutputTokens: 131072,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		pricing: {
			USD: { input: 0.1, cachedInput: 0.002, output: 0.2 },
		},
		priceCategory: 'low',
	},
	{
		id: 'muse-spark-1.2',
		name: 'Muse Spark 1.2',
		family: 'meta',
		version: '1.2',
		detail: 'Agentic coding, 1M context, native vision',
		maxInputTokens: 1048576,
		maxOutputTokens: 131072,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		pricing: {
			USD: { input: 1.25, cachedInput: 0.15, output: 4.25 },
		},
		priceCategory: 'low',
	},
	{
		id: 'muse-spark-1.2-contributor',
		name: 'Muse Spark 1.2 (Contributor)',
		family: 'meta',
		version: '1.2',
		detail: 'Discounted tier, 1M context, native vision',
		maxInputTokens: 1048576,
		maxOutputTokens: 131072,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		pricing: {
			USD: { input: 0.1, cachedInput: 0.002, output: 0.2 },
		},
		priceCategory: 'low',
	},
	{
		id: 'muse-spark-1.1',
		name: 'Muse Spark 1.1',
		family: 'meta',
		version: '1.1',
		detail: 'Agentic coding, 1M context, native vision',
		maxInputTokens: 1048576,
		maxOutputTokens: 131072,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		pricing: {
			USD: { input: 1.25, cachedInput: 0.15, output: 4.25 },
		},
		priceCategory: 'low',
	},
	{
		id: 'muse-ember-1.1',
		name: 'Muse Ember 1.1',
		family: 'meta',
		version: '1.1',
		detail: 'Efficient agent execution, 1M context, native vision',
		maxInputTokens: 1048576,
		maxOutputTokens: 524288,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		supportsMaxReasoningEffort: true,
		pricing: {
			USD: { input: 0.07, cachedInput: 0.002, output: 0.35 },
		},
		priceCategory: 'low',
	},
	{
		id: 'muse-ember-1.0',
		name: 'Muse Ember 1.0',
		family: 'meta',
		version: '1.0',
		detail: 'Efficient agent execution, 1M context, native vision',
		maxInputTokens: 1048576,
		maxOutputTokens: 524288,
		capabilities: {
			toolCalling: META_TOOLS_LIMIT,
			imageInput: true,
			thinking: true,
		},
		requiresThinkingParam: false,
		supportsMaxReasoningEffort: true,
		// Base tier (up to 200K input tokens). Requests above that are billed at
		// Meta's long-context rates, which the picker's single cost cannot express.
		pricing: {
			USD: { input: 0.1, cachedInput: 0.004, output: 0.5 },
		},
		priceCategory: 'low',
	},
];
