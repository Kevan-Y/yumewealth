import * as aws from '@pulumi/aws';
import type * as pulumi from '@pulumi/pulumi';

export const createIntegration = (
  name: string,
  arn: pulumi.Output<string>,
  apiId: pulumi.Output<string>,
  credentialsArn: pulumi.Output<string>,
  opts?: pulumi.CustomResourceOptions,
): aws.apigatewayv2.Integration => {
  return new aws.apigatewayv2.Integration(
    `${name}_integration`,
    {
      apiId,
      credentialsArn,
      integrationType: 'AWS_PROXY',
      integrationUri: arn,
      payloadFormatVersion: '2.0',
    },
    opts,
  );
};
