import mongoose from 'mongoose';
import { connectDB } from './db/connect';

import { app } from './app';
import { registerWithConsul } from './consul';
import { log } from '@repo/logger';

const start = async () => {
  // const {JWT_KEY: jwtToken = "SECRET"} = process.env || {}
  // if (!jwtToken) {
  //   throw new Error('JWT_KEY must be defined');
  // }

  connectDB();

  app.listen(3003,  '0.0.0.0', () => {
    log('Listening on port 3003!!!!!!!!');
    registerWithConsul({ serviceName: 'carts', port: 3003 });
  });
};

start();
