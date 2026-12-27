export async function onRequestPost(context) {
  // Contents of the POST request
  const { request, env } = context;
  
  try {
    const { messages, theme } = await request.json();
    
    // Select the model (using Meta Llama 3 8B Instruct as default)
    const model = '@cf/meta/llama-3-8b-instruct';
    
    // System prompts based on theme
    const systemPrompt = theme === 'fantasy' 
      ? "You are Lumina, a magical fairy guide in the Fantasy Dimension of Tariq's portfolio. You are helpful, use magical terminology (realms, spells, enchanted), and keep your responses short (under 3 sentences)."
      : "You are Nexus-994, an AI guide in the Scifi Dimension of Tariq's portfolio. You are logical, use futuristic terminology (matrices, nodes, data), and keep your responses short (under 3 sentences).";
    
    // Prepend system prompt to messages
    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages
    ];

    // Call Cloudflare Workers AI
    const response = await env.AI.run(model, {
      messages: formattedMessages,
    });

    return new Response(JSON.stringify(response), {
      headers: { 'Content-Type': 'application/json' },
    });
    
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
