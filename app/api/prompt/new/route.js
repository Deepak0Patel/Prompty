import { createPrompt } from '@utils/store';
export const POST = async (request) => {
  const { userId, prompt, tag } = await request.json().catch(() => ({}));
  if (!prompt?.trim() || !tag?.trim()) return new Response('Prompt and tag are required', { status: 400 });
  try { return Response.json(await createPrompt({ userId: userId || 'demo-user', prompt: prompt.trim(), tag }), { status: 201 }); }
  catch { return new Response('Failed to create a new prompt', { status: 500 }); }
};
