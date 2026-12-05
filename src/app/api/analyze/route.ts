import { NextRequest, NextResponse } from 'next/server';
import { AnalyzeRequestSchema, AnalysisResultSchema } from '@/lib/schemas';
import { SYSTEM_PROMPT } from '@/lib/prompts';
import {
  extractLastBalancedJson,
  groundEvidence,
  sanitizeReportingGuidance,
  wrapUntrustedMessage,
} from '@/lib/analysis-utils';
import { buildRulesFallbackResult } from '@/lib/indicators';
import { checkRateLimit } from '@/lib/rate-limit';

export const maxDuration = 60;

const NIM_ENDPOINT = 'https://integrate.api.nvidia.com/v1/chat/completions';
const MODEL_ID = 'nvidia/nemotron-3-ultra-550b-a55b';
const REQUEST_TIMEOUT_MS = 25_000;
const MAX_RETRIES = 1;
const RETRY_DELAY_MS = 800;

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

async function callNemotron(
  apiKey: string,
  messages: { role: string; content: string }[]
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(NIM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
      },
      body: JSON.stringify({
        model: MODEL_ID,
        messages,
        temperature: 0.1,
        top_p: 0.95,
        max_tokens: 4096,
        stream: false,
        reasoning_effort: 'low',
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('REQUEST_TIMEOUT');
    }
    throw new Error('UPSTREAM_NETWORK_ERROR');
  }
}

export async function POST(request: NextRequest) {
  const requestId = crypto.randomUUID();

  // Per-IP rate limiting
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: 'Too many requests. Please wait a moment before analyzing another message.',
        code: 'RATE_LIMITED',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      }
    );
  }

  // Parse request JSON safely
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.', code: 'INVALID_JSON' },
      { status: 400 }
    );
  }

  // Validate request payload
  const validation = AnalyzeRequestSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(
      {
        error: 'Invalid request parameters.',
        code: 'VALIDATION_ERROR',
        details: validation.error.flatten(),
      },
      { status: 400 }
    );
  }

  const { content, contentType, isDemo } = validation.data;
  const apiKey = process.env.NVIDIA_API_KEY?.trim();

  // If API key is not configured, return deterministic rules-fallback (never 500)
  if (!apiKey) {
    return NextResponse.json(
      buildRulesFallbackResult(content, contentType, isDemo ?? false, requestId)
    );
  }

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: wrapUntrustedMessage(content, contentType) },
  ];

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await callNemotron(apiKey, messages);

      if (response.status === 401 || response.status === 403) {
        break;
      }

      if (response.status === 429 || response.status >= 500) {
        if (attempt < MAX_RETRIES) {
          await new Promise((r) => setTimeout(r, RETRY_DELAY_MS * (attempt + 1)));
          continue;
        }
        break;
      }

      if (!response.ok) {
        break;
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const modelContent = data?.choices?.[0]?.message?.content;

      if (!modelContent || typeof modelContent !== 'string') {
        if (attempt < MAX_RETRIES) continue;
        break;
      }

      const rawParsed = extractLastBalancedJson(modelContent);
      if (!rawParsed || typeof rawParsed !== 'object' || Array.isArray(rawParsed)) {
        if (attempt < MAX_RETRIES) continue;
        break;
      }

      // Enforce application-owned reporting guidance before schema validation
      const sanitizedCandidate = {
        ...(rawParsed as Record<string, unknown>),
        reportingGuidance: sanitizeReportingGuidance(),
      };

      const resultValidation = AnalysisResultSchema.safeParse(sanitizedCandidate);
      if (!resultValidation.success) {
        if (attempt < MAX_RETRIES) continue;
        break;
      }

      const grounded = groundEvidence(content, resultValidation.data);

      return NextResponse.json({
        ...grounded,
        isDemo: isDemo ?? false,
        source: 'nvidia-nim' as const,
        analyzedAt: new Date().toISOString(),
        requestId,
      });
    } catch {
      if (attempt < MAX_RETRIES) {
        continue;
      }
      break;
    }
  }

  // Deterministic rules-based fallback on any model error, timeout, or invalid output
  return NextResponse.json(
    buildRulesFallbackResult(content, contentType, isDemo ?? false, requestId)
  );
}

// Same-origin restricted CORS preflight
export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get('origin');
  const allowedOrigin = request.nextUrl.origin;

  if (origin && origin !== allowedOrigin) {
    return new NextResponse(null, { status: 403 });
  }

  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };

  if (origin === allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
  }

  return new NextResponse(null, {
    status: 204,
    headers,
  });
}
