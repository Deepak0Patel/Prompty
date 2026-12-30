import { connectToDB } from '@utils/database';
export const dynamic = 'force-dynamic';
export const GET = async () => {
  const db = await connectToDB();
  return Response.json({ ok: true, database: db ? 'mongodb' : 'demo-memory', demoMode: !db, authConfigured: Boolean(process.env.GOOGLE_ID && process.env.GOOGLE_CLIENT_SECRET) });
};
