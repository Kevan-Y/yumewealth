import { SSMClient } from '@aws-sdk/client-ssm';
import { tracer } from './tracer';

/**
 * Singleton SSM client — reused across Lambda invocations within the same container.
 */
export const ssmClient = tracer.captureAWSv3Client(new SSMClient({}));
