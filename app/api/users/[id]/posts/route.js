import { userPosts } from '@utils/store';
export const dynamic = 'force-dynamic';
export const GET = async (req, { params }) => Response.json(await userPosts(params.id));
