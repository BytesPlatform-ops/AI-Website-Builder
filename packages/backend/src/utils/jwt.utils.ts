/**
 * JWT Utilities for token generation and validation
 */

import crypto from 'crypto';

interface TokenPayload {
  userId: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

/**
 * Generate a random token (for now - should use jsonwebtoken in production)
 */
export function generateToken(payload: TokenPayload, expiresIn: string = '24h'): string {
  // NOTE: In production, use jsonwebtoken library
  // This is a placeholder implementation
  const tokenData = JSON.stringify({
    ...payload,
    iat: Math.floor(Date.now() / 1000),
  });

  return Buffer.from(tokenData).toString('base64');
}

/**
 * Verify token
 */
export function verifyToken(token: string): TokenPayload | null {
  try {
    // NOTE: In production, use jsonwebtoken library for proper verification
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

/**
 * Generate refresh token
 */
export function generateRefreshToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Extract bearer token from authorization header
 */
export function extractBearerToken(authHeader?: string): string | null {
  if (!authHeader) return null;

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {
    return null;
  }

  return parts[1];
}
