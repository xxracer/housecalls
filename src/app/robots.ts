import type { MetadataRoute } from 'next';

/**
 * Robots policy. Explicitly ALLOW the crawlers that feed AI search and
 * answer engines. Blocking these removes the site from AI answers.
 *
 * Search-tier (citations):
 *   - OAI-SearchBot (ChatGPT Search), ChatGPT-User
 *   - Claude-SearchBot, Claude-User
 *   - PerplexityBot, Perplexity-User
 *   - Googlebot (feeds AI Overviews and AI Mode)
 *   - Applebot (Siri/Spotlight), Bingbot (Copilot)
 *
 * Training-tier (allowed here, but does not affect citations):
 *   - GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot,
 *     Amazonbot, Meta-ExternalAgent/Fetcher, cohere-ai, YouBot,
 *     DuckAssistBot
 */
export default function robots(): MetadataRoute.Robots {
  const allowAi = [
    'GPTBot',
    'ChatGPT-User',
    'OAI-SearchBot',
    'ClaudeBot',
    'Claude-User',
    'Claude-SearchBot',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
    'Amazonbot',
    'Meta-ExternalAgent',
    'Meta-ExternalFetcher',
    'DuckAssistBot',
    'cohere-ai',
    'cohere-training-data-crawler',
    'YouBot',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
      // Per-AI-bot allow rules so the Semrush AI tracker sees a clean
      // "allow" decision for each bot. We restate the same disallow set.
      ...allowAi.map((ua): { userAgent: string; allow: string; disallow: string[] } => ({
        userAgent: ua,
        allow: '/',
        disallow: ['/admin/', '/api/'],
      })),
    ],
    sitemap: 'https://www.mynoblehousecalls.com/sitemap.xml',
    host: 'https://www.mynoblehousecalls.com',
  };
}
