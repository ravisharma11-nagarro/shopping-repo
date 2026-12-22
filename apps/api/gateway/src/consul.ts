import { log, warn } from '@repo/logger';
import { config, serviceRoutes } from './config';

interface ConsulHealthEntry {
  Service: {
    Address: string;
    Port: number;
  };
}

const rrIndex: Record<string, number> = {};

export async function resolveServiceUrl(serviceName: string): Promise<string> {
  try {
    const res = await fetch(
      `${config.consulUrl}/v1/health/service/${serviceName}?passing=true`
    );

    if (res.ok) {
      const instances = (await res.json()) as ConsulHealthEntry[];
      if (instances.length > 0) {
        const current = rrIndex[serviceName] ?? 0;
        const selected = instances[current % instances.length];
        rrIndex[serviceName] = current + 1;

        const host = selected.Service.Address || '127.0.0.1';
        return `http://${host}:${selected.Service.Port}`;
      }
    }
  } catch(error) {
    warn(`[Gateway] Error message: ${error || ''}`)
  }

  const route = serviceRoutes.find((r) => r.serviceName === serviceName);
  if (route?.fallbackUrl) {
    return route.fallbackUrl;
  }

  throw new Error(`No healthy instances found for ${serviceName}`);
}
