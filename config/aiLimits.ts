export const AI_LIMITS: Record<string, number> = {
  short_content: 450,   // 80–120 words paragraph
  social_post: 250,     // LinkedIn / Instagram / Twitter long caption
  email: 600,           // proper marketing email
  summary: 350,         // solid summary of long text
  rewrite: 900,         // rewrite + improve tone
  blog: 2000            // long-form article (900–1200 words)
};

export const HARD_MAX_OUTPUT = 2200; // global safety cap
