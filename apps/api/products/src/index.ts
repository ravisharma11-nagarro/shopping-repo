import mongoose from 'mongoose';
import { connectDB } from './db/connect';

import { app } from './app';
import { registerWithConsul } from './consul';
import { log } from '@repo/logger';

const start = async () => {
  // const {JWT_KEY: jwtToken = "SECRET", MONGO_URI = "http://127.0.0.1:38077"} = process.env || {}
  // if (!jwtToken) {
  //   throw new Error('JWT_KEY must be defined');
  // }
  // if (!MONGO_URI) {
  //   throw new Error('MONGO_URI must be defined');
  // }

  connectDB();

  app.listen(3002,  '0.0.0.0', () => {
    log('Listening on port 3002!!!!!!!!');
    registerWithConsul({ serviceName: 'products', port: 3002 });
  });
};

start();
