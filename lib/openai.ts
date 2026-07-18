import OpenAI from "openai";

let client: OpenAI | null = null;

export function getOpenAIClient(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey === "sk-your-key-here") return null;
  if (!client) {
    client = new OpenAI({ apiKey, timeout: 25000, maxRetries: 1 });
  }
  return client;
}

export function isOpenAIAvailable(): boolean {
  return getOpenAIClient() !== null;
}
