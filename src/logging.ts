const ROUTES = [
  '/api/health', '/api/events', '/api/config', '/api/admin/events', '/api/reservations',
];
const METHODS = ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'];
const ERROR_CODES: Record<number, string> = {
  400: 'INVALID_INPUT',
  401: 'UNAUTHORIZED',
  404: 'NOT_FOUND',
  405: 'METHOD_NOT_ALLOWED',
  409: 'CAPACITY_CONFLICT',
  500: 'INTERNAL_ERROR',
};

function normalizeRoute(pathname: string): string {
  if (ROUTES.includes(pathname)) return pathname;
  if (/^\/api\/events\/[^/]+$/.test(pathname)) return '/api/events/:id';
  if (/^\/api\/reservations\/[^/]+\/cancel$/.test(pathname)) return '/api/reservations/:id/cancel';
  return 'unmatched';
}

export function logRequest(
  requestId: string, method: string, pathname: string, status: number, durationMs: number,
): void {
  const level = status >= 500 ? 'error' : 'info';
  const entry = JSON.stringify({
    kind: 'http',
    level,
    requestId,
    method: METHODS.includes(method) ? method : 'OTHER',
    route: normalizeRoute(pathname),
    status,
    durationMs: Math.round(durationMs),
    timestamp: new Date().toISOString(),
    errorCode: ERROR_CODES[status],
  });
  if (level === 'error') console.error(entry);
  else console.info(entry);
}
