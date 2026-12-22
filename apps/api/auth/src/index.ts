import { createServer } from './server';
import { connectDB } from './db/connect';
import { log } from '@repo/logger';
import { registerWithConsul } from './consul';

const start = async () => {
  const port = Number(process.env.AUTH_PORT) || 3001;
  const host = process.env.HOST_URL || '0.0.0.0';

  const app = createServer();

  await connectDB();

  app.listen(port, host, () => {
    log(`Auth service listening on the port ${port}`);
    registerWithConsul({ serviceName: 'auth', port: port });
  });
};

start();
