import type {
  ClientErrorStatusCode,
  ServerErrorStatusCode,
} from '@models/StatusCode';

type AppExceptionOptions = ErrorOptions & {
  statusCode?: ClientErrorStatusCode | ServerErrorStatusCode;
};

export class AppException extends Error {
  readonly statusCode: ClientErrorStatusCode | ServerErrorStatusCode;

  constructor(
    message: string,
    statusCodeOrOptions:
      | ClientErrorStatusCode
      | ServerErrorStatusCode
      | AppExceptionOptions = 500,
    options?: ErrorOptions,
  ) {
    const statusCode =
      typeof statusCodeOrOptions === 'number'
        ? statusCodeOrOptions
        : (statusCodeOrOptions.statusCode ?? 500);
    const errorOptions =
      typeof statusCodeOrOptions === 'number' ? options : statusCodeOrOptions;

    super(message, errorOptions);
    Error.captureStackTrace(this, this.constructor);

    this.name = 'AppException';
    this.statusCode = statusCode;
  }
}
