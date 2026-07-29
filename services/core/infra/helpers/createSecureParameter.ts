import * as aws from '@pulumi/aws';
import type * as pulumi from '@pulumi/pulumi';
import type { Config } from '../models/Config';

export const createSecureParameter = (
  parameterName: string,
  config: Config,
  opts?: pulumi.CustomResourceOptions,
): aws.ssm.Parameter => {
  return new aws.ssm.Parameter(
    `${config.nameWithEnvironment}_${parameterName}_ssm`,
    {
      description: `${parameterName} - manually update this value`,
      name: `/${config.nameWithEnvironment}/${parameterName}Key`,
      type: aws.ssm.ParameterType.SecureString,
      value: '<Default>',
    },
    {
      ...opts,
      ignoreChanges: ['value'],
    },
  );
};
