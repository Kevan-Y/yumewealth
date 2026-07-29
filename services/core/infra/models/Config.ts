export interface Config {
  name: string;
  environment: string;
  nameWithEnvironment: string;
  aws: {
    region: string;
  };
  stackTag: string;
  logLevel: string;
}
