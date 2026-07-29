export interface Config {
  name: string;
  environment: string;
  nameWithEnvironment: string;
  stageVersion: string;
  aws: {
    region: string;
  };
  stackTag: string;
  clerk: {
    issuerUrl: string;
    audience: string;
  };
}
