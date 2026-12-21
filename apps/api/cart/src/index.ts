import mongoose from 'mongoose';
import { connectDB } from './db/connect';

import { app } from './app';

const start = async () => {
  // const {JWT_KEY: jwtToken = "SECRET"} = process.env || {}
  // if (!jwtToken) {
  //   throw new Error('JWT_KEY must be defined');
  // }

  connectDB();

  app.listen(3003, () => {
    console.log('Listening on port 3003!!!!!!!!');
  });
};

start();
