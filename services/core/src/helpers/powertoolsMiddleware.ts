import { logger } from '@clients/logger';
import { tracer } from '@clients/tracer';
import type { Context, Next } from 'hono';

/**
 * Hono middleware that injects Powertools context (Logger + Tracer) into each invocation.
 * Must be the first middleware on every handler app.
 */
export const powertoolsMiddleware = async (c: Context, next: Next) => {
  const lambdaContext = c.env.lambdaContext;

  if (lambdaContext) {
    logger.addContext(lambdaContext);
  }

  tracer.annotateColdStart();
  tracer.addServiceNameAnnotation();

  await next();
};
