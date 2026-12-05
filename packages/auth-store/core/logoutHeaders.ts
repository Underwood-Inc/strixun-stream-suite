export function buildAuthLogoutRequestHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (typeof window !== 'undefined' && window.location?.origin) {
    headers.Origin = window.location.origin;
  }
  return headers;
}