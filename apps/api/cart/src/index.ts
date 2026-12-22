import { connectDB } from './db/connect';

import { app } from './app';
import { log } from '@repo/logger';
import { registerWithConsul } from './consul';

const start = async () => {
  const port = Number(process.env.CART_PORT) || 3003;
  const host = process.env.HOST_URL || '0.0.0.0';

  connectDB();

  app.listen(port,  host, () => {
    log(`Carts Service Listening on port ${port}!!!!!!!!`);
    registerWithConsul({ serviceName: 'carts', port: port });
  });
};

start();
