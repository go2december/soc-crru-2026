/**
 * Shared helpers for HttpOnly cookie-based admin authentication.
 */

export function safeRedirectPath(
  raw: string | null | undefined,
  fallback: string,
): string {
  if (!raw) return fallback;
  return raw.startsWith('/') && !raw.startsWith('//') ? raw : fallback;
}

export function adminFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  return fetch(input, {
    ...init,
    credentials: 'include',
  });
}

export async function logoutAdminSession(apiBaseUrl = ''): Promise<void> {
  try {
    await fetch(`${apiBaseUrl}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
  } catch {
    // Ignore network errors during logout; cookie/session cleanup still proceeds
  } finally {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('admin_token');
    }
  }
}
