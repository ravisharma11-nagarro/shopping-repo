import { log, warn } from '@repo/logger';
import crypto from 'crypto';

interface ConsulRegisterOptions {
  serviceName: string; // 'auth' | 'products' | 'cart'
  port: number | string;        // 3001 | 3002 | 3003
  consulUrl?: string;  // Default: http://localhost:8500
  serviceHost?: string; // Address returned to gateway (Default: 127.0.0.1)
  healthHost?: string;  // Address Consul uses to poll /health
}

export async function registerWithConsul({
  serviceName,
  port = 3001,
  consulUrl = process.env.CONSUL_URL || 'http://localhost:8500',
  serviceHost = process.env.SERVICE_HOST || '127.0.0.1',
  // Use 'host.docker.internal' if Consul runs in Docker and your Node app runs on Windows
  healthHost = process.env.CONSUL_HEALTH_HOST || 'host.docker.internal',
}: ConsulRegisterOptions): Promise<void> {
  const serviceId = `${serviceName}-${port}-${crypto.randomUUID().slice(0, 8)}`;

  const registrationPayload = {
    ID: serviceId,
    Name: serviceName,
    Address: serviceHost,
    Port: port,
    Check: {
      HTTP: `http://${healthHost}:${port}/health`,
      Interval: '10s',
      Timeout: '3s',
      DeregisterCriticalServiceAfter: '1m',
    },
  };

  try {
    const res = await fetch(`${consulUrl}/v1/agent/service/register`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registrationPayload),
    });

    if (!res.ok) {
      throw new Error(`Consul registration failed with status ${res.status}`);
    }

    log(`[Consul] Registered '${serviceName}' (${serviceId}) on port ${port}`);
  } catch (err) {
    warn(`[Consul] Could not register '${serviceName}': ${(err as Error).message}`);
    return;
  }

  // Deregister cleanly when stopping the server (Ctrl+C / nodemon restart)
  const deregister = async () => {
    try {
      await fetch(`${consulUrl}/v1/agent/service/deregister/${serviceId}`, {
        method: 'PUT',
      });
      log(`[Consul] Deregistered '${serviceId}'`);
    } catch {
      // Ignore errors during shutdown
    } finally {
      process.exit(0);
    }
  };

  process.once('SIGINT', deregister);
  process.once('SIGTERM', deregister);
}
