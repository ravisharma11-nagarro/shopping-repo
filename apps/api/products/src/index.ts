import { connectDB } from './db/connect';
import { log } from '@repo/logger';

import { app } from './app';
import { registerWithConsul } from './consul';

const start = async () => {
  const port = Number(process.env.PRODUCT_API_PORT) || 3002;

  connectDB();

  app.listen(port,  '0.0.0.0', () => {
    log(`Product Service listening on port ${port}!!!!!!!!`);
    registerWithConsul({ serviceName: 'products', port: port });
  });
};

start();
