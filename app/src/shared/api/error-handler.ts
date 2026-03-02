import { AxiosError } from 'axios';

class ApiError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

class ErrorHandler {
  static handle(error: unknown): never {
    if (!this.isAxiosError(error)) {
      throw new ApiError('Unexpected error', 0);
    }

    const status = error.response?.status ?? 0;

    switch (status) {
      case 400:
        throw new ApiError('Bad request', 400);
      case 401:
        throw new ApiError('Unauthorized', 401);
      case 403:
        throw new ApiError('Forbidden', 403);
      case 500:
        throw new ApiError('Server error', 500);
      default:
        throw new ApiError('Unknown error', status);
    }
  }

  private static isAxiosError(error: unknown): error is AxiosError {
    return typeof error === 'object' && error !== null && 'isAxiosError' in error;
  }
}

export { ApiError, ErrorHandler };
