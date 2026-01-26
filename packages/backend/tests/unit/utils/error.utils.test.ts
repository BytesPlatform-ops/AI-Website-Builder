/**
 * Example Unit Test
 * Tests for error utilities
 */

import {
  AppError,
  ValidationError,
  AuthenticationError,
  NotFoundError,
  getErrorCode,
  isOperationalError,
} from '../src/utils/error.utils';

describe('Error Utilities', () => {
  describe('Custom Error Classes', () => {
    it('should create an AppError', () => {
      const error = new AppError(400, 'Test error');
      expect(error.statusCode).toBe(400);
      expect(error.message).toBe('Test error');
      expect(error.isOperational).toBe(true);
    });

    it('should create a ValidationError', () => {
      const error = new ValidationError('Invalid input');
      expect(error.statusCode).toBe(400);
      expect(error.message).toBe('Invalid input');
    });

    it('should create an AuthenticationError', () => {
      const error = new AuthenticationError('Not authenticated');
      expect(error.statusCode).toBe(401);
      expect(error.message).toBe('Not authenticated');
    });

    it('should create a NotFoundError', () => {
      const error = new NotFoundError('User not found');
      expect(error.statusCode).toBe(404);
      expect(error.message).toBe('User not found');
    });
  });

  describe('getErrorCode', () => {
    it('should return correct error codes', () => {
      expect(getErrorCode(400)).toBe('BAD_REQUEST');
      expect(getErrorCode(401)).toBe('UNAUTHORIZED');
      expect(getErrorCode(403)).toBe('FORBIDDEN');
      expect(getErrorCode(404)).toBe('NOT_FOUND');
      expect(getErrorCode(500)).toBe('INTERNAL_SERVER_ERROR');
    });

    it('should return UNKNOWN_ERROR for unmapped codes', () => {
      expect(getErrorCode(418)).toBe('UNKNOWN_ERROR');
    });
  });

  describe('isOperationalError', () => {
    it('should identify operational errors', () => {
      const error = new ValidationError('Invalid');
      expect(isOperationalError(error)).toBe(true);
    });

    it('should identify non-operational errors', () => {
      const error = new Error('Generic error');
      expect(isOperationalError(error)).toBe(false);
    });
  });
});
