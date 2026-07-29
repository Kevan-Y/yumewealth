import type { Config } from '../models/Config';

export const stackTag = (
  config: Config,
): { Environment: string; StackTag: string } => {
  return {
    Environment: config.environment,
    StackTag: config.stackTag,
  } as const;
};
