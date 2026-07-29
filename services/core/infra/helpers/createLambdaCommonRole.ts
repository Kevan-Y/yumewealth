import * as aws from '@pulumi/aws';
import type * as pulumi from '@pulumi/pulumi';
import type { Config } from '../models/Config';

export const createLambdaCommonRole = (
  config: Config,
  opts?: pulumi.CustomResourceOptions,
): { arn: pulumi.Output<string>; name: pulumi.Output<string> } => {
  const lambdaRole = new aws.iam.Role(
    `${config.nameWithEnvironment}_commonlambdaRole`,
    {
      assumeRolePolicy: {
        Statement: [
          {
            Action: 'sts:AssumeRole',
            Effect: 'Allow',
            Principal: { Service: 'lambda.amazonaws.com' },
            Sid: '',
          },
        ],
        Version: '2012-10-17',
      },
    },
    opts,
  );

  new aws.iam.RolePolicyAttachment(
    'lambdaManagedPoliciesAWSLambdaBasicExecutionRole',
    {
      policyArn: aws.iam.ManagedPolicy.AWSLambdaBasicExecutionRole,
      role: lambdaRole.name,
    },
    opts,
  );

  new aws.iam.RolePolicyAttachment(
    'lambdaManagedPoliciesAWSXRayDaemonWriteAccess',
    {
      policyArn: aws.iam.ManagedPolicy.AWSXRayDaemonWriteAccess,
      role: lambdaRole.name,
    },
    opts,
  );

  return { arn: lambdaRole.arn, name: lambdaRole.name };
};
