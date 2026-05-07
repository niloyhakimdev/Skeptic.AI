import { NextResponse } from 'next/server';

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com';
const GENERATE_CONTENT_API_VERSION = 'v1beta';
const MODELS_API_VERSION = 'v1beta';
const DEFAULT_MODEL_CANDIDATES = [
  'gemini-2.5-flash',
  'gemini-2.5-pro',
  'gemini-2.0-flash',
];
const MODEL_CACHE_TTL_MS = 5 * 60 * 1000;

const ROAST_SCHEMA = {
  type: 'object',
  properties: {
    survivalScore: { type: 'integer', description: 'A number from 0 to 100.' },
    survivalText: {
      type: 'string',
      description: 'Max 15 words. A brutal, punchy summary of why this idea will fail.',
    },
    harshReality: {
      type: 'array',
      items: { type: 'string' },
      description: 'Exactly 4 blunt bullet points. Max 10 words per point. Very short.',
    },
    competitors: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          stats: { type: 'string', description: 'Max 5 words. E.g., 1M+ users or $5M ARR' },
          status: { type: 'string' },
        },
        required: ['name', 'stats', 'status'],
      },
    },
    pivotPaths: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Max 5 words.' },
          description: { type: 'string', description: 'Max 15 words. Actionable pivot.' },
          match: { type: 'integer' },
        },
        required: ['title', 'description', 'match'],
      },
    },
    viralPotential: { type: 'integer', description: 'A number from 1 to 100.' },
    viralText: {
      type: 'string',
      description: 'Max 12 words. Cynical viral prediction.',
    },
  },
  required: [
    'survivalScore',
    'survivalText',
    'harshReality',
    'competitors',
    'pivotPaths',
    'viralPotential',
    'viralText',
  ],
} as const;

type RoastResponse = {
  survivalScore: number;
  survivalText: string;
  harshReality: string[];
  competitors: Array<{ name: string; stats: string; status: string }>;
  pivotPaths: Array<{ title: string; description: string; match: number }>;
  viralPotential: number;
  viralText: string;
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
    finishReason?: string;
  }>;
  promptFeedback?: {
    blockReason?: string;
  };
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
};

type ModelListResponse = {
  models?: Array<{
    name?: string;
    baseModelId?: string;
    supportedGenerationMethods?: string[];
  }>;
};

type ModelFailure = {
  model: string;
  status: number;
  message: string;
};

let cachedModelCandidates:
  | {
      expiresAt: number;
      models: string[];
    }
  | undefined;

function buildPrompt(idea: string) {
  return `
You are Skeptic.AI, a brutally honest, cynical, yet highly analytical Silicon Valley VC and startup validator.
Your job is to aggressively roast startup ideas, find critical flaws, identify saturated markets, and provide realistic pivot paths.
Do not be polite. Be ruthless, factual, and use startup terminology (CAC, LTV, Churn, PMF).

CRITICAL RULE: Keep all text EXTREMELY SHORT, punchy, and concise. Maximum 1-2 short sentences per field. No long paragraphs.

Analyze the following startup idea:
"${idea}"

Return ONLY valid JSON that matches the provided schema.
Keep harshReality to exactly 4 items (max 10-15 words each).
Keep pivotPaths to exactly 3 items.
Keep competitors to exactly 5 items.
`.trim();
}
function cleanJsonText(text: string) {
  return text.replace(/```json/gi, '').replace(/```/g, '').trim();
}

function extractGeminiText(data: GeminiResponse) {
  const text = data.candidates
    ?.flatMap((candidate) => candidate.content?.parts ?? [])
    .map((part) => part.text?.trim())
    .find(Boolean);

  if (!text) {
    const blockReason = data.promptFeedback?.blockReason;
    throw new Error(blockReason ? `Gemini blocked the request: ${blockReason}` : 'Gemini returned no text.');
  }

  return text;
}

function getConfiguredModel() {
  const model = process.env.GEMINI_MODEL?.trim();
  return model ? model : undefined;
}

function getDefaultCandidates() {
  return [getConfiguredModel(), ...DEFAULT_MODEL_CANDIDATES].filter(
    (model): model is string => Boolean(model),
  );
}

function dedupeModels(models: string[]) {
  return [...new Set(models.map((model) => model.trim()).filter(Boolean))];
}

function isTextGenerationModel(model: string) {
  return (
    model.startsWith('gemini-') &&
    !model.includes('embedding') &&
    !model.includes('image') &&
    !model.includes('tts') &&
    !model.includes('live')
  );
}

async function listSupportedModels(apiKey: string) {
  if (cachedModelCandidates && cachedModelCandidates.expiresAt > Date.now()) {
    return cachedModelCandidates.models;
  }

  const response = await fetch(
    `${GEMINI_API_BASE}/${MODELS_API_VERSION}/models?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'GET',
      cache: 'no-store',
    },
  );

  if (!response.ok) {
    throw new Error(`Unable to list Gemini models (${response.status} ${response.statusText}).`);
  }

  const data = (await response.json()) as ModelListResponse;
  const models = dedupeModels(
    (data.models ?? [])
      .filter((model) => model.supportedGenerationMethods?.includes('generateContent'))
      .map((model) => model.baseModelId ?? model.name?.replace(/^models\//, '') ?? '')
      .filter(isTextGenerationModel),
  );

  cachedModelCandidates = {
    expiresAt: Date.now() + MODEL_CACHE_TTL_MS,
    models,
  };

  return models;
}

async function callGemini(apiKey: string, model: string, prompt: string): Promise<RoastResponse> {
  const response = await fetch(
    `${GEMINI_API_BASE}/${GENERATE_CONTENT_API_VERSION}/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseJsonSchema: ROAST_SCHEMA,
        },
      }),
    },
  );

  if (!response.ok) {
    let message = `${response.status} ${response.statusText}`;

    try {
      const errorData = (await response.json()) as GeminiResponse;
      message = errorData.error?.message || message;
    } catch {
      // Ignore JSON parsing failures and keep the HTTP status text.
    }

    const failure = {
      model,
      status: response.status,
      message,
    } satisfies ModelFailure;

    throw failure;
  }

  const data = (await response.json()) as GeminiResponse;
  const responseText = cleanJsonText(extractGeminiText(data));

  return JSON.parse(responseText) as RoastResponse;
}

async function generateRoast(apiKey: string, prompt: string) {
  const failures: ModelFailure[] = [];
  const triedModels = new Set<string>();

  const tryModels = async (models: string[]) => {
    for (const model of models) {
      if (triedModels.has(model)) {
        continue;
      }

      triedModels.add(model);

      try {
        const roastData = await callGemini(apiKey, model, prompt);
        return { roastData, model };
      } catch (error) {
        if (
          typeof error === 'object' &&
          error !== null &&
          'model' in error &&
          'status' in error &&
          'message' in error
        ) {
          failures.push(error as ModelFailure);
          continue;
        }

        throw error;
      }
    }

    return undefined;
  };

  const preferredResult = await tryModels(getDefaultCandidates());
  if (preferredResult) {
    return preferredResult;
  }

  const discoveredModels = await listSupportedModels(apiKey);
  const discoveredResult = await tryModels(discoveredModels);
  if (discoveredResult) {
    return discoveredResult;
  }

  throw new Error(
    `No working Gemini model found. Attempts: ${failures
      .map((failure) => `${failure.model} (${failure.status})`)
      .join(', ')}`,
  );
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Missing GEMINI_API_KEY on the server.' },
      { status: 500 },
    );
  }

  try {
    const body = (await req.json()) as { idea?: string };
    const idea = body.idea?.trim();

    if (!idea) {
      return NextResponse.json({ error: 'Idea is required for validation.' }, { status: 400 });
    }

    const { roastData, model } = await generateRoast(apiKey, buildPrompt(idea));
    return NextResponse.json({ ...roastData, model });
  } catch (error) {
    console.error('Skeptic.AI Engine Error:', error);

    return NextResponse.json(
      { error: 'The Brutality Engine crashed. Your idea was so bad it broke the AI.' },
      { status: 500 },
    );
  }
}
