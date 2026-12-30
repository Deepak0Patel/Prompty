import { getPrompt, updatePrompt, deletePrompt } from '@utils/store';
export const dynamic = 'force-dynamic';
export const GET = async (req, { params }) => { const p = await getPrompt(params.id); return p ? Response.json(p) : new Response('Prompt Not Found', { status: 404 }); };
export const PATCH = async (req, { params }) => {
  const { prompt, tag } = await req.json().catch(() => ({}));
  if (!prompt?.trim() || !tag?.trim()) return new Response('Prompt and tag are required', { status: 400 });
  const p = await updatePrompt(params.id, { prompt: prompt.trim(), tag });
  return p ? Response.json(p) : new Response('Prompt not found', { status: 404 });
};
export const DELETE = async (req, { params }) => { await deletePrompt(params.id); return new Response('Prompt deleted successfully', { status: 200 }); };
