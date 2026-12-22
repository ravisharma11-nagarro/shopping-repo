import { Router, Request, Response } from 'express';
import { resolveServiceUrl } from '../consul';
import { optionalJwt } from '../middlewares/auth';

const router = Router();

async function fetchServiceData<T>(
  serviceName: string,
  path: string,
  headers: Record<string, string>,
  fallback: T
): Promise<{ data: T; ok: boolean }> {
  try {
    const baseUrl = await resolveServiceUrl(serviceName);
    const res = await fetch(`${baseUrl}${path}`, {
      headers,
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return { data: fallback, ok: false };
    return { data: (await res.json()) as T, ok: true };
  } catch {
    return { data: fallback, ok: false };
  }
}

router.get('/', optionalJwt, async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const forwardHeaders: Record<string, string> = userId
    ? {
      'x-user-id': userId,
      'x-user-role': req.user?.role ?? 'user',
      ...(req.headers.cookie ? { cookie: req.headers.cookie } : {}),
    }
    : {};

  // Always fetch products; only fetch cart if user is authenticated
  const [productsResult, cartResult] = await Promise.all([
    fetchServiceData('products', '/products', {}, []),
    userId
      ? fetchServiceData('cart', `/cart/${userId}`, forwardHeaders, null)
      : Promise.resolve({ data: null, ok: true }),
  ]);

  if (!productsResult.ok && !cartResult.ok) {
    res.status(502).json({ error: 'Downstream services unavailable' });
    return;
  }

  res.json({
    authenticated: Boolean(userId),
    userId: userId ?? null,
    products: productsResult.data,
    cart: cartResult.data,
    partial: !productsResult.ok || !cartResult.ok,
  });
});

export default router;
