
import mongoose from 'mongoose';
import { log, warn } from '@repo/logger';

export const connectDB = async () => {
  try {
    const databaseURL = process.env.PRODUCT_DB_URL || 'mongodb://127.0.0.1:38077/shopping_db';
    await mongoose.connect(databaseURL);
    log('Connected to MongoDB');
  } catch (err) {
    warn('MongoDB connection error:' + err);
    process.exit(1);
  }
};