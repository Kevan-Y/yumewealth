import { StatusCode } from '@models/StatusCode';

export const ErrorMessage = {
  [StatusCode.BAD_REQUEST]: {
    genericInvalidRequest:
      'The request is invalid. Please check the provided data.',
    genericMalformedBody:
      'The request body is malformed or missing required fields.',
    genericMalformedQuery:
      'The request query parameters are malformed or missing required fields.',
  },
  [StatusCode.UNAUTHORIZED]: {
    genericUnauthorizedBody:
      'Unauthorized access. Please provide valid authentication credentials.',
  },
  [StatusCode.CONFLICT]: {
    genericConflictBody:
      'The request could not be completed due to a conflict with the current state of the resource.',
  },
  [StatusCode.NOT_FOUND]: {
    genericNotFoundBody: 'The requested resource was not found.',
  },
  [StatusCode.INTERNAL_SERVER_ERROR]: {
    genericServerError: 'An unexpected error occurred on the server.',
  },
};
