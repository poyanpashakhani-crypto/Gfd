/**
 * Cryptographic Utility for Secure Password Hashing
 * Uses Web Crypto API (crypto.subtle.digest) with SHA-256 and salt.
 */

const SALT = "_pasha_cms_secure_salt_2026";

/**
 * Asynchronously generates a SHA-256 hex string for a given password string.
 */
export async function hashPassword(password: string): Promise<string> {
  const trimmed = password.trim();
  const encoder = new TextEncoder();
  const data = encoder.encode(trimmed + SALT);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Compares plain input password with a target SHA-256 hash.
 */
export async function verifyPassword(inputPassword: string, targetHash: string): Promise<boolean> {
  const computedHash = await hashPassword(inputPassword);
  return computedHash === targetHash;
}
