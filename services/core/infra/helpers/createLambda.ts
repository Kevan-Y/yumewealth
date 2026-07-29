import * as aws from '@pulumi/aws';
import * as pulumi from '@pulumi/pulumi';
import { API_GATEWAY_TIMEOUT_TIME } from '../constants';
import type { Config } from '../models/Config';

export const createLambda = (
  name: string,
  path: string,
  roleArn: pulumi.Output<string>,
  config: Config,
  option: Partial<aws.lambda.FunctionArgs>,
  opts?: pulumi.CustomResourceOptions,
): aws.lambda.Function => {
  const lambda = new aws.lambda.Function(
    `${config.nameWithEnvironment}_${name}`,
    {
      architectures: ['arm64'],
      code: new pulumi.asset.AssetArchive({
        '.': new pulumi.asset.FileArchive(`../dist/${path}`),
      }),
      memorySize: 512,
      role: roleArn,
      runtime: aws.lambda.Runtime.NodeJS24dX,
      timeout: API_GATEWAY_TIMEOUT_TIME,
      tracingConfig: { mode: 'Active' },
      ...option,
    },
    opts,
  );

  new aws.cloudwatch.LogGroup(
    `${config.nameWithEnvironment}_${name}_log_group`,
    {
      name: pulumi.interpolate`/aws/lambda/${lambda.name}`,
      retentionInDays: config.environment === 'prod' ? 30 : 14,
    },
    opts,
  );

  new aws.ssm.Parameter(
    `${config.nameWithEnvironment}_${name}SSM`,
    {
      name: `/${config.nameWithEnvironment}/${name}Key`,
      type: aws.ssm.ParameterType.String,
      value: lambda.arn,
    },
    opts,
  );

  return lambda;
};
