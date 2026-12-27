export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    if (url.pathname === '/api/chat' && request.method === 'POST') {
      try {
        const { messages } = await request.json();
        const model = '@cf/meta/llama-3.1-8b-instruct';

        const systemPrompt =
          "You are ZYX-404, an alien AI guide in the Sci-Fi Dimension of Alex Rivera's portfolio website. You speak in a futuristic, logical tone using sci-fi terminology (matrices, nodes, data streams). You can answer any question the user asks while staying in character. Keep responses concise (2-3 sentences max). If asked about the portfolio, mention the Command Center (home), Project Galaxy (projects), and Signal Transmission (contact).";

        const formattedMessages = [
          { role: 'system', content: systemPrompt },
          ...(Array.isArray(messages) ? messages.slice(-10) : []),
        ];

        const aiResult = await env.AI.run(model, {
          messages: formattedMessages,
        });

        const responseText = aiResult?.response || aiResult?.result?.response || '';

        return new Response(JSON.stringify({ response: responseText }), {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        });
      } catch (err) {
        console.error('AI Chat Error:', err.message);
        return new Response(JSON.stringify({ error: 'Chat service unavailable', response: '' }), {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
