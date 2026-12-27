interface Env {
  SHOWCASE_URL: string;
  GITHUB_PAGES_BASE: string;
  CLOUDFLARE_STATIC_BASE: string;
  VERCEL_BASE: string;
  NETLIFY_BASE: string;
  FIREBASE_BASE: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/health') {
      return Response.json(
        {
          ok: true,
          shard: 'cloudflare-edge-01',
          role: 'edge-ssr-and-shard-router',
          providers: {
            showcase: env.SHOWCASE_URL,
            githubPages: env.GITHUB_PAGES_BASE,
            cloudflareStatic: env.CLOUDFLARE_STATIC_BASE,
            vercel: env.VERCEL_BASE,
            netlify: env.NETLIFY_BASE,
            firebase: env.FIREBASE_BASE,
          },
          timestamp: new Date().toISOString(),
        },
        {
          headers: {
            'Cache-Control': 'no-store',
          },
        }
      );
    }

    // Future edge-rendered SSR templates mount here under /edge/<slug>
    if (url.pathname.startsWith('/edge/')) {
      return new Response(
        'Edge SSR slot reserved. Add SSR handlers under deploy/cloudflare-workers/src/routes/.',
        { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
      );
    }

    return Response.redirect(env.SHOWCASE_URL || 'https://portfoliobuilders.pages.dev/', 301);
  },
};
