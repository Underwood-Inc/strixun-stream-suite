/**
 * Auth errors that distinguish transport/outage from invalid session.
 * Invalid session → clear local auth. Transport → preserve prior state.
 */

export class AuthTransportError extends Error {
  override readonly name = 'AuthTransportError';

  constructor(message: string) {
    super(message);
  }
}

/**
 * True when /auth/me failed due to network or auth service outage (not 401/403).
 */
export function isAuthTransportError(error: unknown): boolean {
  if (error instanceof AuthTransportError) {
    return true;
  }
  if (error instanceof Error) {
    return (
      error.message.includes('Network error checking authentication') ||
      error.message.includes('Auth service returned error')
    );
  }
  return false;
}