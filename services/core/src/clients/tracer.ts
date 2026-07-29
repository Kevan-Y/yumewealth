import { Tracer } from '@aws-lambda-powertools/tracer';

/**
 * Shared Powertools Tracer instance.
 * Reads POWERTOOLS_SERVICE_NAME from environment automatically.
 * X-Ray subsegments are captured for all AWS SDK v3 clients instrumented with captureAWSv3Client.
 */
export const tracer = new Tracer();
