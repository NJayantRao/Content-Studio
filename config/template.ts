export const PROMPT_TEMPLATES: Record<string, (input: string) => string> = {
  blog: (input) =>
    `Write a detailed, engaging blog article about:\n${input}`,

  short_content: (input) =>
    `Write short engaging content about:\n${input}`,

  rewrite: (input) =>
    `Rewrite the following content professionally and fix grammar:\n${input}`,

  summary: (input) =>
    `Summarize the following text clearly:\n${input}`,

  email: (input) =>
    `Write a professional email about:\n${input}`,

  social_post: (input) =>
    `Write an engaging social media post about:\n${input}`
};
