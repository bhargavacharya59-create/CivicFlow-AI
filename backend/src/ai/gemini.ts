/**
 * Gemini AI client initializer.
 *
 * HOW TO ACTIVATE:
 *   1. Go to https://aistudio.google.com/app/apikey
 *   2. Create an API key
 *   3. Add to .env:  GEMINI_API_KEY=your-key-here
 *
 * When the key is present the real Gemini API is used.
 * When absent, every function returns structured mock data so the
 * rest of the app works without any API key during development.
 */

import { env } from '../config/env';
import logger   from '../utils/logger';

export type GeminiModel = 'gemini-1.5-flash' | 'gemini-1.5-pro' | 'gemini-pro';

let geminiClient: import('@google/generative-ai').GoogleGenerativeAI | null = null;

export async function getGeminiClient(): Promise<import('@google/generative-ai').GoogleGenerativeAI | null> {
  if (!env.gemini.apiKey) return null;
  if (geminiClient) return geminiClient;

  try {
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    geminiClient = new GoogleGenerativeAI(env.gemini.apiKey);
    logger.info('  🤖  Gemini AI: Client initialized');
    return geminiClient;
  } catch (err) {
    logger.error('  ❌  Gemini init failed', { err });
    return null;
  }
}

/**
 * Send a text prompt and get a response string.
 * Returns mockResponse if Gemini is not configured.
 */
export async function textPrompt(
  prompt: string,
  mockResponse: string,
  model: GeminiModel = 'gemini-1.5-flash',
): Promise<string> {
  const client = await getGeminiClient();
  if (!client) {
    logger.debug('[Gemini] Using mock response (no API key)');
    return mockResponse;
  }
  try {
    const genModel = client.getGenerativeModel({ model });
    const result   = await genModel.generateContent(prompt);
    return result.response.text();
  } catch (err) {
    logger.warn('[Gemini] textPrompt failed — returning mock', { err });
    return mockResponse;
  }
}

/**
 * Send a multimodal prompt (text + image).
 * imageBase64 should be the base64-encoded image without the data URL prefix.
 */
export async function visionPrompt(
  text: string,
  imageBase64: string,
  mimeType: string,
  mockResponse: string,
  model: GeminiModel = 'gemini-1.5-flash',
): Promise<string> {
  const client = await getGeminiClient();
  if (!client) {
    logger.debug('[Gemini] Using mock vision response (no API key)');
    return mockResponse;
  }
  try {
    const genModel = client.getGenerativeModel({ model });
    const result   = await genModel.generateContent([
      text,
      { inlineData: { data: imageBase64, mimeType } },
    ]);
    return result.response.text();
  } catch (err) {
    logger.warn('[Gemini] visionPrompt failed — returning mock', { err });
    return mockResponse;
  }
}
