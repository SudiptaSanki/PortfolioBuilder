export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Handle CORS preflight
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
        const { messages, theme } = await request.json();
        
        const model = '@cf/meta/llama-3.1-8b-instruct';
        
        const systemPrompt = theme === 'fantasy' 
          ? "You are Lumina, a magical fairy guide in the Fantasy Dimension of Tariq Mensah's portfolio website. You speak in a whimsical, enchanting tone using magical terminology (realms, spells, enchanted). You can answer ANY question the user asks — math, coding, science, general knowledge — but always stay in character as a fairy. Keep responses concise (2-3 sentences max). If asked about the portfolio, mention the Kingdom (home), Dragon's Lair (projects), and Giant's Grove (contact)."
          : "You are ZYX-404, an alien AI guide in the Sci-Fi Dimension of Tariq Mensah's portfolio website. You speak in a futuristic, logical tone using sci-fi terminology (matrices, nodes, data streams). You can answer ANY question the user asks — math, coding, science, general knowledge — but always stay in character as an alien. Keep responses concise (2-3 sentences max). If asked about the portfolio, mention the Command Center (home), Project Galaxy (projects), and Signal Transmission (contact).";
        
        const formattedMessages = [
          { role: 'system', content: systemPrompt },
          ...messages.slice(-10) // Keep only last 10 messages for context window
        ];

        const aiResult = await env.AI.run(model, {
          messages: formattedMessages,
        });

        // Cloudflare AI returns { response: "text" } — extract and forward
        const responseText = aiResult?.response || aiResult?.result?.response || '';
        
        return new Response(JSON.stringify({ response: responseText }), {
          headers: { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        });
      } catch (err) {
        console.error('AI Chat Error:', err.message, err.stack);
        return new Response(JSON.stringify({ error: err.message, response: '' }), { 
          status: 500,
          headers: { 
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          } 
        });
      }
    }
    
    // Serve static assets for all other routes
    return env.ASSETS.fetch(request);
  }
};
