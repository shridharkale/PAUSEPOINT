import { z } from 'zod';

// Request schema for scam analysis
export const AnalyzeRequestSchema = z.object({
  content: z.string().min(1, 'Message content is required').max(10000, 'Content too long (max 10,000 characters)'),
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

export const AnalysisResultSchema = z.object({
  assessment: z.string(),
  riskLevel: z.enum(['HIGH CONCERN', 'NEEDS VERIFICATION', 'NO STRONG INDICATORS DETECTED']),
  warningSigns: z.array(WarningSignSchema),
  evidence: z.array(z.string()),
  tactics: z.array(z.string()),
  strategyInterpretation: z.string(),
  immediateActions: z.array(ImmediateActionSchema),
  pauseProtocol: PauseProtocolSchema,
  reportingGuidance: ReportingGuidanceSchema,
  isDemo: z.boolean().optional(),
  analyzedAt: z.string().datetime().optional(),
});

export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;

// Demo scenario schema
export const DemoScenarioSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  content: z.string(),
  contentType: z.enum(['sms', 'whatsapp', 'email', 'transcript', 'other']),
  expectedRiskLevel: z.enum(['HIGH CONCERN', 'NEEDS VERIFICATION', 'NO STRONG INDICATORS DETECTED']),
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