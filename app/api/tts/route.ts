import { NextRequest } from 'next/server'

// Optional provider-based TTS (PlayHT, ElevenLabs, OpenAI). For this implementation we
// just expose a health endpoint and a stub to keep deployment OK when no keys provided.

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // This endpoint is a placeholder. Real providers could be implemented here.
    // To keep serverless minimal, we'll respond with 501 and the client will fallback to local synth.
    return new Response(JSON.stringify({ error: 'No TTS provider configured' }), { status: 501 });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Invalid request' }), { status: 400 });
  }
}
