/**
 * Minimal Phase-1 auth helpers.
 * Phase 2 will replace these with Web Crypto PIN hashing + Dexie auth table.
 */

const AUTH_KEY = 'field-scanner-auth';

/** Call after a successful PIN login. */
export function setAuthenticated(): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_KEY, 'true');
  }
}

/** Returns true if the user has authenticated in this browser. */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(AUTH_KEY) === 'true';
}

/** Clear auth — used by logout. */
export function clearAuthenticated(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_KEY);
  }
}
