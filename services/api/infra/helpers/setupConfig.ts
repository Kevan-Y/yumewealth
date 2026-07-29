import * as pulumi from '@pulumi/pulumi';
import type { Config } from '../models/Config';

export const setupConfig = (): Config => {
  const rawConfig = new pulumi.Config();

  return {
    aws: rawConfig.requireObject('aws'),
    clerk: rawConfig.requireObject('clerk'),
    environment: rawConfig.require('environment'),
    name: rawConfig.name,
    nameWithEnvironment:
      rawConfig.require('environment') === 'prod'
        ? `${rawConfig.name}`
        : `${rawConfig.name}_${rawConfig.require('environment')}`,
    stackTag: rawConfig.require('stackTag'),
    stageVersion: rawConfig.require('stageVersion'),
  };
};
