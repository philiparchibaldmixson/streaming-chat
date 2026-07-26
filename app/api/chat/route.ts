import { streamText, convertToModelMessages, type UIMessage } from 'ai';
import { AI_CONFIG } from '@/lib/ai/config';

// Extend max execution duration for Vercel/Serverless routes
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: UIMessage[] };

    if (!body.messages || !Array.isArray(body.messages)) {
      return Response.json(
        { error: 'Invalid payload: "messages" must be an array.' },
        { status: 400 }
      );
    }

    // Initialize stream via Vercel AI SDK
    const result = streamText({
      model: AI_CONFIG.model,
      system: AI_CONFIG.systemPrompt,
      temperature: AI_CONFIG.temperature,
      maxTokens: AI_CONFIG.maxTokens,
      messages: await convertToModelMessages(body.messages),
      // Propagate client disconnects to cancel model execution
      abortSignal: request.signal,
    });

    // Return the UI streaming protocol response
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('[API/CHAT ERROR]:', error);
    return Response.json(
      { error: 'Internal Server Error during chat generation.' },
      { status: 500 }
    );
  }
}
