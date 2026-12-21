
import mongoose from 'mongoose';
import { log, warn } from '@repo/logger';

export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:38077/auth');
    log('Connected to MongoDB');
  } catch (err) {
    warn('MongoDB connection error:' + err);
    process.exit(1);
  }
};
