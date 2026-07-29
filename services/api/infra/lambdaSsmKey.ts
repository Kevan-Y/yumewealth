// Mirrors the nameWithEnvironment logic from starter_core's setupConfig.
const coreStackPrefix = (environment: string) =>
  environment === 'prod' ? 'starter_core' : `starter_core_${environment}`;

export const lambdaSsmKey = (environment: string) => {
  const prefix = coreStackPrefix(environment);
  return {
    healthHandlerKey: `/${prefix}/healthHandlerKey`,
  } as const;
};
