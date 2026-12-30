import Prompt from '@models/prompt';
import { connectToDB } from '@utils/database';
// Graceful demo store: seeded in-memory prompts when MongoDB is not configured/reachable,
// so the live site works end-to-end (browse/search/create/edit/delete) without secrets.
// Data resets on redeploy/cold start. Set MONGODB_URI for persistence.
const DEMO_USER = { _id: 'demo-user', username: 'deepakpatel', email: 'demo@promptopia.app', image: '' };
const seed = [
  ['Act as a senior React developer. Review my component for performance, accessibility and clean-code issues, then give a refactored version with explanations.', 'webdevelopment'],
  ['Write a LinkedIn post about building a RAG app that chats with a GitHub codebase. Hook first line, short paragraphs, 5 hashtags, end with a question.', 'content'],
  ['Explain system design for a URL shortener to a mid-level developer: APIs, database schema, caching, rate limiting and scaling trade-offs.', 'systemdesign'],
  ['Create a 7-day study plan to learn Node.js deeply: daily topics, one mini-project per day and interview questions to revise.', 'learning'],
  ['Act as an interviewer for a Full Stack role. Ask me one question at a time about React, Node and MongoDB, and score each answer.', 'interview'],
  ['Generate 10 startup ideas that use AI to help developers, with target user, MVP scope and monetisation for each.', 'idea'],
  ['Rewrite my resume bullet points to be impact-driven with strong action verbs, without inventing metrics.', 'career'],
  ['Design a REST API for a task manager: endpoints, auth with JWT, validation, error format and pagination examples.', 'backend'],
];
if (!global.__promptopiaDemo) {
  global.__promptopiaDemo = seed.map(([prompt, tag], i) => ({ _id: `demo-${i+1}`, prompt, tag, creator: DEMO_USER, createdAt: new Date(Date.now()-i*864e5).toISOString() }));
}
const demo = () => global.__promptopiaDemo;
export async function listPrompts() {
  if (await connectToDB()) return Prompt.find({}).populate('creator').sort({ _id: -1 });
  return [...demo()].reverse();
}
export async function getPrompt(id) {
  if (await connectToDB()) { try { return await Prompt.findById(id).populate('creator'); } catch { return null; } }
  return demo().find(p => p._id === id) || null;
}
export async function createPrompt({ userId, prompt, tag }) {
  const cleanTag = String(tag).replace(/^#/, '').trim().toLowerCase();
  if (await connectToDB()) { const p = new Prompt({ creator: userId, prompt, tag: cleanTag }); await p.save(); return p; }
  const p = { _id: `demo-${Date.now()}`, prompt, tag: cleanTag, creator: DEMO_USER, createdAt: new Date().toISOString() };
  demo().push(p); return p;
}
export async function updatePrompt(id, { prompt, tag }) {
  const cleanTag = String(tag).replace(/^#/, '').trim().toLowerCase();
  if (await connectToDB()) { const p = await Prompt.findById(id); if (!p) return null; p.prompt = prompt; p.tag = cleanTag; await p.save(); return p; }
  const p = demo().find(x => x._id === id); if (!p) return null; p.prompt = prompt; p.tag = cleanTag; return p;
}
export async function deletePrompt(id) {
  if (await connectToDB()) { await Prompt.findByIdAndDelete(id); return true; }
  const i = demo().findIndex(x => x._id === id); if (i >= 0) demo().splice(i, 1); return true;
}
export async function userPosts(id) {
  if (await connectToDB()) { try { return await Prompt.find({ creator: id }).populate('creator'); } catch { return []; } }
  return demo().filter(p => p.creator._id === id || id === 'demo-user');
}
export { DEMO_USER };
