import 'dotenv/config';
import { StatusCode } from '@models/StatusCode';
import { AppException } from './AppException';

/**
 * Reads required environment variables. Lightweight — no AWS SDK imports.
 */
export class EnvConfigHelper {
  private constructor() {}

  static get usersTableName(): string {
    return EnvConfigHelper.getRequired('USERS_TABLE_NAME');
  }

  static getRequired(variableName: string): string {
    const value = process.env[variableName];
    if (!value) {
      throw new AppException(
        `${variableName} is not defined`,
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }
    return value;
  }
}
