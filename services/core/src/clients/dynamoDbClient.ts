import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { tracer } from './tracer';

const client = tracer.captureAWSv3Client(new DynamoDBClient({}));

const dynamoDBClient = DynamoDBDocumentClient.from(client);

export { dynamoDBClient };
