import { GetParameterCommand } from '@aws-sdk/client-ssm';
import { ssmClient } from '@clients/ssmClient';
import { StatusCode } from '@models/StatusCode';
import { AppException } from './AppException';
import { InMemoryCache } from './InMemoryCache';

const ONE_HOUR_MS = 60 * 60 * 1000;
const cache = new InMemoryCache(ONE_HOUR_MS);

/**
 * Reads secrets from AWS SSM Parameter Store with caching.
 * Only import this in handlers that actually need SSM (e.g., webhook handler).
 */
export class SsmConfigHelper {
  private constructor() {}

  static async getRequired(key: string): Promise<string> {
    const cached = cache.get<string>(key);
    if (cached) return cached;

    const response = await ssmClient.send(
      new GetParameterCommand({ Name: key, WithDecryption: true }),
    );

    const value = response.Parameter?.Value;
    if (!value) {
      throw new AppException(
        `SSM parameter not found: ${key}`,
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }

    cache.set(key, value);
    return value;
  }
}
