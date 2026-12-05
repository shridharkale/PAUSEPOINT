import { NextRequest, NextResponse } from 'next/server';
import { AnalyzeRequestSchema, AnalysisResultSchema } from '@/lib/schemas';
import { SYSTEM_PROMPT } from '@/lib/prompts';

// Model configuration
const NIM_ENDPOINT = 'https://integrate.api.nvidia.com/v1/chat/completions';
const MODEL_ID = 'nvidia/nemotron-3-ultra-550b-a55b';
const REQUEST_TIMEOUT_MS = 30000;
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 1000;

function getApiKey(): string {
  const key = process.env.NVIDIA_API_KEY;
  if (!key) {
    throw new Error('NVIDIA_API_KEY not configured');
  }
  return key;
}

async function callNemotron(
  messages: { role: string; content: string }[]
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(NIM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getApiKey()}`,
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL_ID,
        messages,
        temperature: 0.1,
        top_p: 0.95,
        max_tokens: 4096,
        stream: false,
        // Nemotron 3 Ultra uses reasoning_effort for thinking mode
        reasoning_effort: 'medium',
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
    throw error;
  }
}

function extractJsonFromResponse(text: string): unknown {
  // Try direct parse first
  try {
    return JSON.parse(text);
  } catch {
    // Try to extract JSON from markdown code blocks or reasoning content
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        // Fall through
      }
    }
    throw new Error('INVALID_MODEL_RESPONSE');
  }
}

function buildAnalysisPrompt(userContent: string, contentType: string): string {
  return `Analyze this ${contentType} message for scam manipulation tactics.

MESSAGE CONTENT:
"""
${userContent}
"""

Provide your analysis as JSON per the system prompt schema.`;
}

export async function POST(request: NextRequest) {
  const requestId = crypto.randomUUID();

  try {
    // Parse and validate request
    const body = await request.json();
    const validation = AnalyzeRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request', code: 'VALIDATION_ERROR', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { content, contentType, isDemo } = validation.data;

    // For demo scenarios, we could return precomputed results for speed/reliability
    // But for now, we run live analysis for everything (demos are labeled in response)
    
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: buildAnalysisPrompt(content, contentType) },
    ];

    // Call Nemotron with retries
    let response: Response;
    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      try {
        response = await callNemotron(messages);
        
        if (response.status === 429) {
          // Rate limited
          if (attempt < MAX_RETRIES) {
            await new Promise(r => setTimeout(r, RETRY_DELAY_MS * (attempt + 1)));
            continue;
          }
          return NextResponse.json(
            { error: 'AI service temporarily unavailable (rate limited). Please try again in a moment.', code: 'RATE_LIMITED' },
            { status: 429 }
          );
        }

        if (response.status === 401) {
          return NextResponse.json(
            { error: 'AI service authentication failed. Please contact administrator.', code: 'AUTH_ERROR' },
            { status: 500 }
          );
        }

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`API_ERROR_${response.status}: ${errorText}`);
        }

        const data = await response.json();
        const modelContent = data.choices?.[0]?.message?.content;

        if (!modelContent) {
          throw new Error('EMPTY_MODEL_RESPONSE');
        }

        // Extract and validate JSON from model response
        const parsed = extractJsonFromResponse(modelContent);
        const resultValidation = AnalysisResultSchema.safeParse(parsed);

        if (!resultValidation.success) {
          console.error('Model response validation failed:', resultValidation.error);
          throw new Error('INVALID_MODEL_RESPONSE');
        }

        const result = resultValidation.data;
        
        // Add metadata
        return NextResponse.json({
          ...result,
          isDemo: isDemo ?? false,
          analyzedAt: new Date().toISOString(),
          requestId,
        });

      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        
        if (lastError.message === 'REQUEST_TIMEOUT') {
          if (attempt < MAX_RETRIES) continue;
          return NextResponse.json(
            { error: 'AI analysis timed out. Please try again.', code: 'TIMEOUT' },
            { status: 504 }
          );
        }
        
        if (lastError.message === 'INVALID_MODEL_RESPONSE' || lastError.message === 'EMPTY_MODEL_RESPONSE') {
          if (attempt < MAX_RETRIES) continue;
        }
        
        // Don't retry on validation errors or auth errors
        break;
      }
    }

    // All retries exhausted
    console.error(`Analysis failed after ${MAX_RETRIES + 1} attempts:`, lastError);
    return NextResponse.json(
      { error: 'Analysis failed. Please try again.', code: 'ANALYSIS_FAILED', details: lastError?.message },
      { status: 500 }
    );

  } catch (error) {
    console.error('Analysis endpoint error:', error);
    return NextResponse.json(
      { error: 'Internal server error', code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS (if needed)
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}