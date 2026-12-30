import mongoose from 'mongoose';
let state = null; // null unknown, true connected, false unavailable
export const connectToDB = async () => {
  if (state !== null) return state;
  if (!process.env.MONGODB_URI) { state = false; return false; }
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(process.env.MONGODB_URI, { dbName: 'share_prompt', serverSelectionTimeoutMS: 3000, connectTimeoutMS: 3000 });
    state = true;
  } catch (e) { console.log('MongoDB unavailable, demo mode:', e.message); state = false; }
  return state;
};
export const isDemoMode = async () => !(await connectToDB());
