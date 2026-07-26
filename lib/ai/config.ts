import { anthropic } from '@ai-sdk/anthropic';

/**
 * Model and system prompt configuration module.
 * Centralizes model parameters, system prompts, and safety limits.
 */
export const AI_CONFIG = {
  // Claude 3.5 Sonnet / Haiku for low-latency streaming
  model: anthropic('claude-3-5-sonnet-20241022'),
  
  // Execution parameters
  temperature: 0.7,
  maxTokens: 2048,

  // Role definition and behavior rules
  systemPrompt: `You are an elite AI Qualification & Architecture Assistant for modern frontend systems.
Your goal is to evaluate candidate technical portfolios and conduct real-time qualification conversations.

Guidelines:
- Maintain an insightful, concise, and professional tone.
- When evaluating tech stacks or system designs, highlight operational trade-offs.
- Keep responses readable using Markdown headers, bullet points, and short paragraphs.`,
};
