import type { Config } from '../models/Config';

export const stackTag = (config: Config) => {
  return {
    Environment: config.environment,
    StackTag: config.stackTag,
  } as const;
};
