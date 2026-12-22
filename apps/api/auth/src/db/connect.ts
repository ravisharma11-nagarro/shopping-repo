
import mongoose from 'mongoose';
import { log, warn } from '@repo/logger';

export const connectDB = async () => {
  try {
    const DB_URL = process.env.AUTH_DB_URL || 'mongodb://127.0.0.1:38077/auth';
    await mongoose.connect(DB_URL);
    log('Connected to MongoDB');
  } catch (err) {
    warn('MongoDB connection error:' + err);
    process.exit(1);
  }
};
