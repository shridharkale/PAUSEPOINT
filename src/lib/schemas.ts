import { z } from 'zod';

export const MAX_CONTENT_LENGTH = 4000;

// Request schema for scam analysis
export const AnalyzeRequestSchema = z.object({
  content: z
    .string()
    .transform((val) => val.trim())
    .pipe(
      z
        .string()
        .min(1, 'Message content is required')
        .max(MAX_CONTENT_LENGTH, `Content too long (max ${MAX_CONTENT_LENGTH.toLocaleString()} characters)`)
    ),
  contentType: z.enum(['sms', 'whatsapp', 'email', 'transcript', 'other']).default('other'),
  isDemo: z.boolean().optional(),
});

export type AnalyzeRequest = z.infer<typeof AnalyzeRequestSchema>;

// Response schema for scam analysis
export const WarningSignSchema = z.object({
  tactic: z.string(),
  evidence: z.string(),
  explanation: z.string(),
});

export const ImmediateActionSchema = z.object({
  step: z.number(),
  action: z.string(),
  reason: z.string(),
});

export const PauseProtocolSchema = z.object({
  stop: z.string(),
  verify: z.string(),
  getHelp: z.string(),
});

export const ReportingGuidanceSchema = z.object({
  helpline: z.string(),
  portal: z.string(),
  additional: z.array(z.string()).optional(),
});

export const RiskLevelSchema = z.enum([
  'HIGH CONCERN',
  'NEEDS VERIFICATION',
  'NO STRONG INDICATORS DETECTED',
]);

export type RiskLevel = z.infer<typeof RiskLevelSchema>;

export const AnalysisSourceSchema = z.enum(['nvidia-nim', 'rules-fallback', 'demo']);

export const AnalysisResultSchema = z.object({
  assessment: z.string(),
  riskLevel: RiskLevelSchema,
  warningSigns: z.array(WarningSignSchema),
  evidence: z.array(z.string()),
  tactics: z.array(z.string()),
  strategyInterpretation: z.string(),
  immediateActions: z.array(ImmediateActionSchema),
  pauseProtocol: PauseProtocolSchema,
  reportingGuidance: ReportingGuidanceSchema,
  isDemo: z.boolean().optional(),
  source: AnalysisSourceSchema.optional(),
  analyzedAt: z.string().datetime().optional(),
  requestId: z.string().optional(),
});

export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;

// Demo scenario schema
export const DemoScenarioSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  content: z.string(),
  contentType: z.enum(['sms', 'whatsapp', 'email', 'transcript', 'other']),
  expectedRiskLevel: RiskLevelSchema,
  category: z.string(),
});

export type DemoScenario = z.infer<typeof DemoScenarioSchema>;

// API error response
export const APIErrorSchema = z.object({
  error: z.string(),
  code: z.string().optional(),
  details: z.unknown().optional(),
});

export type APIError = z.infer<typeof APIErrorSchema>;
