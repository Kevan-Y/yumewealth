import * as aws from '@pulumi/aws';
import type * as pulumi from '@pulumi/pulumi';
import type { Config } from '../models/Config';

export const createResourceGroup = (
  config: Config,
  opts?: pulumi.CustomResourceOptions,
): aws.resourcegroups.Group => {
  return new aws.resourcegroups.Group(
    `${config.nameWithEnvironment}_stack_group`,
    {
      name: `${config.nameWithEnvironment}_stack_group`,
      resourceQuery: {
        query: JSON.stringify({
          ResourceTypeFilters: ['AWS::AllSupported'],
          TagFilters: [
            {
              Key: 'StackTag',
              Values: [config.stackTag],
            },
          ],
        }),
      },
    },
    opts,
  );
};
