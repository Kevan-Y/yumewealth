import { Logger } from '@aws-lambda-powertools/logger';

/**
 * Shared Powertools Logger instance.
 * Reads POWERTOOLS_SERVICE_NAME and LOG_LEVEL from environment automatically.
 */
export const logger = new Logger();
