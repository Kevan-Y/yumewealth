import type { RequestWithAuth } from '@models/RequestWithAuth';
import type { Context } from 'hono';

export function createRequestWithAuth<
  TParam = never,
  TBody = never,
  TQuery = never,
>(
  c: Context,
  options?: { body?: TBody; query?: TQuery; param?: TParam },
): RequestWithAuth<TParam, TBody, TQuery> {
  return {
    userId: c.get('userId'),
    ...(options?.param !== undefined && { param: options.param }),
    ...(options?.body !== undefined && { body: options.body }),
    ...(options?.query !== undefined && { query: options.query }),
  } as RequestWithAuth<TParam, TBody, TQuery>;
}
