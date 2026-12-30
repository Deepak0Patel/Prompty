import { listPrompts } from '@utils/store';
export const dynamic = 'force-dynamic';
export const GET = async () => { try { return Response.json(await listPrompts()); } catch { return new Response('Failed to fetch all prompts', { status: 500 }); } };
