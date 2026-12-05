export interface AuthLogoutRequestHeaders extends Record<string, string> {
  'Content-Type': string;
  Origin?: string;
}

export function buildAuthLogoutRequestHeaders(): AuthLogoutRequestHeaders {
  const headers: AuthLogoutRequestHeaders = {
    'Content-Type': 'application/json',
  };
  if (typeof window !== 'undefined' && window.location?.origin) {
    headers.Origin = window.location.origin;
  }
  return headers;
}