import { logger } from '@clients/logger';
import { errorMessageMapper } from '@mappers/errorMessageMapper';
import { ErrorMessage } from '@models/ErrorMessage';
import { StatusCode } from '@models/StatusCode';
import type { Context, Next } from 'hono';

export const auth = async (c: Context, next: Next) => {
  const claims = c.env.event.requestContext.authorizer?.jwt?.claims;

  if (!claims?.sub) {
    logger.warn('Unauthorized request — missing JWT claims.sub');
    return c.json(
      errorMessageMapper(
        ErrorMessage[StatusCode.UNAUTHORIZED].genericUnauthorizedBody,
      ),
      StatusCode.UNAUTHORIZED,
    );
  }

  logger.appendKeys({ userId: claims.sub });

  c.set('userId', claims.sub);
  c.set('claims', claims);

  return next();
};
