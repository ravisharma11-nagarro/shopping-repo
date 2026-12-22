import { createServer } from './server';
import { connectDB } from './db/connect';
import { log } from '@repo/logger';
import { registerWithConsul } from './consul';

const start = async () => {
  await connectDB();

  const app = createServer();

  app.listen(3001, '0.0.0.0', () => {
    log(`Auth service listening on the port ${3001}`);
    registerWithConsul({ serviceName: 'auth', port: 3001 });
  });
};

start();
