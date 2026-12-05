import { describe, expect, test } from 'vitest';
import {
  requestClientHostname,
  tryGetCookieDomainForClientRequest,
} from './cookie-domains.js';

const productionEnv = {
  ENVIRONMENT: 'production',
  ALLOWED_ORIGINS:
    'https://sss.idling.app,https://idling.app,https://auth.idling.app',
};

describe('logout cookie domains', () => {
  test('requestClientHostname prefers Origin over Host on auth.idling.app', () => {
    const request = new Request('https://auth.idling.app/auth/logout', {
      method: 'POST',
      headers: {
        Host: 'auth.idling.app',
        Origin: 'https://sss.idling.app',
      },
    });

    expect(requestClientHostname(request)).toBe('sss.idling.app');
  });

  test('tryGetCookieDomainForClientRequest maps sss.idling.app to .idling.app', () => {
    const request = new Request('https://auth.idling.app/auth/logout', {
      method: 'POST',
      headers: {
        Origin: 'https://idling.app',
      },
    });

    expect(tryGetCookieDomainForClientRequest(request, productionEnv)).toBe(
      '.idling.app'
    );
  });
});