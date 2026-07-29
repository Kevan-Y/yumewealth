import * as aws from '@pulumi/aws';
import * as pulumi from '@pulumi/pulumi';
import { createIntegration } from './helpers/createIntegration';
import { createRoutes } from './helpers/createRoutes';
import { getLambdaArn } from './helpers/getLambdaArn';
import { setupConfig } from './helpers/setupConfig';
import { stackTag } from './helpers/stackTag';
import { lambdaSsmKey } from './lambdaSsmKey';

const config = setupConfig();

const provider = new aws.Provider('aws', {
  defaultTags: {
    tags: {
      'managed-by': 'pulumi',
      'pulumi:project': pulumi.getProject(),
      'pulumi:stack': pulumi.getStack(),
      ...stackTag(config),
    },
  },
});

const ssmKeys = lambdaSsmKey(config.environment);

const healthHandlerArn = getLambdaArn(ssmKeys.healthHandlerKey, { provider });

// ── API Gateway ───────────────────────────────────────────────────────────────

const api = new aws.apigatewayv2.Api(
  `${config.nameWithEnvironment}_api`,
  {
    corsConfiguration: {
      allowHeaders: ['*'],
      allowMethods: ['*'],
      allowOrigins: ['*'],
    },
    name: `${config.nameWithEnvironment}_api`,
    protocolType: 'HTTP',
  },
  { provider },
);

// ── IAM role for API Gateway → Lambda invocation ──────────────────────────────

const apiGatewayRole = new aws.iam.Role(
  `${config.nameWithEnvironment}_api_gateway_role`,
  {
    assumeRolePolicy: {
      Statement: [
        {
          Action: 'sts:AssumeRole',
          Effect: 'Allow',
          Principal: { Service: 'apigateway.amazonaws.com' },
          Sid: '',
        },
      ],
      Version: '2012-10-17',
    },
  },
  { provider },
);

new aws.iam.RolePolicy(
  `${config.nameWithEnvironment}_api_gateway_policy`,
  {
    policy: pulumi.all([healthHandlerArn]).apply(([healthArn]) =>
      JSON.stringify({
        Statement: [
          {
            Action: 'lambda:InvokeFunction',
            Effect: 'Allow',
            Resource: [healthArn],
          },
        ],
        Version: '2012-10-17',
      }),
    ),
    role: apiGatewayRole.name,
  },
  { provider },
);

// ── JWT Authorizer (Clerk) ────────────────────────────────────────────────────

const authorizer = new aws.apigatewayv2.Authorizer(
  `${config.nameWithEnvironment}_jwt_authorizer`,
  {
    apiId: api.id,
    authorizerType: 'JWT',
    identitySources: ['$request.header.Authorization'],
    jwtConfiguration: {
      audiences: [config.clerk.audience],
      issuer: config.clerk.issuerUrl,
    },
    name: `${config.nameWithEnvironment}_jwt_authorizer`,
  },
  { provider },
);

// ── Integrations & Routes ─────────────────────────────────────────────────────

const healthIntegration = createIntegration(
  `${config.nameWithEnvironment}_health`,
  healthHandlerArn,
  api.id,
  apiGatewayRole.arn,
  { provider },
);

createRoutes(
  `${config.nameWithEnvironment}_health`,
  healthIntegration,
  api.id,
  [{ key: 'GET /v1/health', nameSuffix: 'get_health' }],
  { provider },
  authorizer.id,
);

// ── Stage & Access Logs ───────────────────────────────────────────────────────

const accessLogGroup = new aws.cloudwatch.LogGroup(
  `${config.nameWithEnvironment}_api_access_logs`,
  {
    name: `/aws/apigateway/${config.nameWithEnvironment}_api`,
    retentionInDays: config.environment === 'prod' ? 30 : 14,
  },
  { provider },
);

new aws.apigatewayv2.Stage(
  `${config.nameWithEnvironment}_stage`,
  {
    accessLogSettings: {
      destinationArn: accessLogGroup.arn,
      format: JSON.stringify({
        httpMethod: '$context.httpMethod',
        ip: '$context.identity.sourceIp',
        protocol: '$context.protocol',
        requestId: '$context.requestId',
        requestTime: '$context.requestTime',
        responseLength: '$context.responseLength',
        routeKey: '$context.routeKey',
        status: '$context.status',
      }),
    },
    apiId: api.id,
    autoDeploy: true,
    name: '$default',
  },
  { provider },
);

// ── Exports ───────────────────────────────────────────────────────────────────

export const apiUrl = api.apiEndpoint;
