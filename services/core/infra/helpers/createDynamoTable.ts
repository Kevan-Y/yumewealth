import * as aws from '@pulumi/aws';
import type * as pulumi from '@pulumi/pulumi';
import type { Config } from '../models/Config';

const createDynamoTable = <T extends aws.dynamodb.TableArgs>(
  name: string,
  args: T,
  config: Config,
  opts?: pulumi.CustomResourceOptions,
) => {
  const isProd = config.environment === 'prod';

  const table = new aws.dynamodb.Table(
    `${config.nameWithEnvironment}_${name}`,
    {
      billingMode: 'PAY_PER_REQUEST',
      deletionProtection: isProd ? true : undefined,
      pointInTimeRecovery: { enabled: true },
      ...args,
    },
    {
      protect: true,
      ...opts,
    },
  );

  new aws.ssm.Parameter(
    `${config.nameWithEnvironment}_${name}SSM`,
    {
      name: `/${config.nameWithEnvironment}/${name}Key`,
      type: aws.ssm.ParameterType.String,
      value: table.arn,
    },
    opts,
  );

  return table;
};

export { createDynamoTable };
