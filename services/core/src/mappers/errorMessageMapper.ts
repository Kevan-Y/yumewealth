import type { ErrorMessageDto } from '@models/ErrorMessageDto';

export const errorMessageMapper = (error: string): ErrorMessageDto => ({
  error,
});
