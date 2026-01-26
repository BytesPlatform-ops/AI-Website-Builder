/**
 * Centralized Logger with request tracking
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogContext {
  requestId?: string;
  userId?: string;
  endpoint?: string;
  method?: string;
  statusCode?: number;
  duration?: number;
  [key: string]: any;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';
  private logLevel = (process.env.LOG_LEVEL || 'info') as LogLevel;

  private getTimestamp(): string {
    return new Date().toISOString();
  }

  private shouldLog(level: LogLevel): boolean {
    const levels: Record<LogLevel, number> = {
      debug: 0,
      info: 1,
      warn: 2,
      error: 3,
    };
    return levels[level] >= levels[this.logLevel];
  }

  private formatMessage(level: LogLevel, message: string, context?: LogContext): string {
    const timestamp = this.getTimestamp();
    const contextStr = context ? ` | ${JSON.stringify(context)}` : '';
    return `[${timestamp}] ${level.toUpperCase()}: ${message}${contextStr}`;
  }

  debug(message: string, context?: LogContext): void {
    if (this.shouldLog('debug')) {
      console.log(this.formatMessage('debug', message, context));
    }
  }

  info(message: string, context?: LogContext): void {
    if (this.shouldLog('info')) {
      console.log(this.formatMessage('info', message, context));
    }
  }

  warn(message: string, context?: LogContext): void {
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage('warn', message, context));
    }
  }

  error(message: string, error?: unknown, context?: LogContext): void {
    if (this.shouldLog('error')) {
      const errorDetails = error instanceof Error ? error.stack : String(error);
      const logMessage = `${message}\n${errorDetails}`;
      console.error(this.formatMessage('error', logMessage, context));
    }
  }

  /**
   * Log HTTP request
   */
  logRequest(method: string, endpoint: string, requestId: string): void {
    this.info(`→ ${method} ${endpoint}`, { requestId });
  }

  /**
   * Log HTTP response
   */
  logResponse(
    method: string,
    endpoint: string,
    statusCode: number,
    duration: number,
    requestId: string,
  ): void {
    const status = statusCode >= 400 ? '✗' : '✓';
    this.info(`${status} ${method} ${endpoint} ${statusCode} (${duration}ms)`, {
      requestId,
      statusCode,
      duration,
    });
  }

  /**
   * Log error details
   */
  logErrorDetails(
    error: unknown,
    requestId: string,
    method: string,
    endpoint: string,
  ): void {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;

    this.error(
      `Request failed: ${errorMessage}`,
      new Error(errorStack),
      {
        requestId,
        method,
        endpoint,
      },
    );
  }
}

export const logger = new Logger();
