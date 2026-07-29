import { BaseUrlVersion } from '@constants/baseUrlVersion';
import { auth } from '@helpers/auth';
import { powertoolsMiddleware } from '@helpers/powertoolsMiddleware';
import { StatusCode } from '@models/StatusCode';
import { Hono } from 'hono';
import { handle, type LambdaEvent } from 'hono/aws-lambda';

type Bindings = {
  event: LambdaEvent;
};

const app = new Hono<{ Bindings: Bindings }>().basePath(
  `/${BaseUrlVersion.V1}`,
);

app.use('*', powertoolsMiddleware);

app.get('/health', auth, async (c) => {
  return c.json({ status: 'ok' }, StatusCode.OK);
});

export const handler = handle(app);
