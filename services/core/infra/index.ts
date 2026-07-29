import * as aws from '@pulumi/aws';
import * as pulumi from '@pulumi/pulumi';
import { createLambda } from './helpers/createLambda';
import { createLambdaCommonRole } from './helpers/createLambdaCommonRole';
import { createResourceGroup } from './helpers/createResourceGroup';
import { setupConfig } from './helpers/setupConfig';
import { stackTag } from './helpers/stackTag';

const config = setupConfig();

const provider = new aws.Provider('aws', {
  defaultTags: {
    tags: {
      'managed-by': 'starter-pulumi',
      'pulumi:project': pulumi.getProject(),
      'pulumi:stack': pulumi.getStack(),
      ...stackTag(config),
    },
  },
});

const commonLambdaRole = createLambdaCommonRole(config, { provider });

createResourceGroup(config, { provider });

// ── Lambdas ───────────────────────────────────────────────────────────────────

const healthHandler = createLambda(
  'healthHandler',
  'health/healthHandler',
  commonLambdaRole.arn,
  config,
  {
    environment: {
      variables: {
        LOG_LEVEL: config.logLevel,
        POWERTOOLS_SERVICE_NAME: 'healthHandler',
      },
    },
    handler: 'index.handler',
  },
  { provider },
);

// ── Exports ───────────────────────────────────────────────────────────────────

export const healthHandlerName = healthHandler.name;
