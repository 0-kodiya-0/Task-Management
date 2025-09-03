import type { NextFunction, RequestHandler, Response, Request } from 'express';
import { MongoError } from 'mongodb';
import { Error as MongooseError } from 'mongoose';
import { logger } from './logger';

import jwt from 'jsonwebtoken';

export enum ApiErrorCode {
  // Authentication & Authorization
  AUTH_FAILED = 'AUTH_FAILED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  UNAUTHORIZED = 'UNAUTHORIZED',

  // Validation & Request
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INVALID_PARAMETERS = 'INVALID_PARAMETERS',
  INVALID_REQUEST = 'INVALID_REQUEST',

  // Resources
  RESOURCE_NOT_FOUND = 'RESOURCE_NOT_FOUND',
  RESOURCE_EXISTS = 'RESOURCE_EXISTS',

  // Server & Database
  SERVER_ERROR = 'SERVER_ERROR',
  DATABASE_ERROR = 'DATABASE_ERROR',

  // Network & External
  CONNECTION_ERROR = 'CONNECTION_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',

  // State & Operations
  INVALID_STATE = 'INVALID_STATE',
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: ApiErrorCode;
    message: any;
  };
}

export abstract class BaseError extends Error {
  public abstract readonly statusCode: number;
  public abstract readonly code: ApiErrorCode;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      statusCode: this.statusCode,
    };
  }
}

export class JsonSuccess<T> {
  constructor(
    public readonly data: T,
    public readonly statusCode: number = 200
  ) {}
}

export class AuthError extends BaseError {
  public readonly statusCode = 401;
  public readonly code = ApiErrorCode.AUTH_FAILED;
}

export class ValidationError extends BaseError {
  public readonly statusCode = 400;
  public readonly code = ApiErrorCode.VALIDATION_ERROR;

  constructor(
    message: string,
    public readonly data?: any
  ) {
    super(message);
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      statusCode: this.statusCode,
      ...(this.data && { data: this.data }),
    };
  }
}

export class NotFoundError extends BaseError {
  public readonly statusCode = 404;
  public readonly code = ApiErrorCode.RESOURCE_NOT_FOUND;
}

export class BadRequestError extends BaseError {
  public readonly statusCode = 400;
  public readonly code = ApiErrorCode.INVALID_REQUEST;
}

export class ServerError extends BaseError {
  public readonly statusCode = 500;
  public readonly code = ApiErrorCode.SERVER_ERROR;
}

export const createSuccessResponse = <T>(data: T): ApiResponse<T> => ({
  success: true,
  data,
});

export const createErrorResponse = <T>(
  code: ApiErrorCode,
  message: T
): ApiResponse => {
  if (typeof message === 'object' && message !== null) {
    return {
      success: false,
      error: {
        code,
        message: '',
        ...message,
      },
    };
  }

  return {
    success: false,
    error: {
      code,
      message,
    },
  };
};

export const sendSuccess = <T>(
  res: Response,
  status: number,
  data: T
): void => {
  res.status(status).send(createSuccessResponse(data));
};

export const sendError = <T>(
  res: Response,
  status: number,
  code: ApiErrorCode,
  message: T
): void => {
  res.status(status).send(createErrorResponse(code, message));
};

export const asyncHandler = <T extends Request>(
  fn: (req: T, res: Response, next: NextFunction) => Promise<void> | void
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req as T, res, next)).catch(next);
  };
};

// JWT Error Handler
export const jwtErrorHandler = (
  err: any,
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (
    err instanceof jwt.JsonWebTokenError ||
    err instanceof jwt.TokenExpiredError ||
    err instanceof jwt.NotBeforeError ||
    (err &&
      (err.name === 'JsonWebTokenError' ||
        err.name === 'TokenExpiredError' ||
        err.name === 'NotBeforeError'))
  ) {
    logger.error('JWT Error:', err);

    if (
      err instanceof jwt.TokenExpiredError ||
      err.name === 'TokenExpiredError'
    ) {
      return res
        .status(401)
        .json(
          createErrorResponse(
            ApiErrorCode.TOKEN_EXPIRED,
            'The provided token has expired'
          )
        );
    }

    if (err instanceof jwt.NotBeforeError || err.name === 'NotBeforeError') {
      return res
        .status(401)
        .json(
          createErrorResponse(
            ApiErrorCode.TOKEN_INVALID,
            'The token cannot be used yet (not before error)'
          )
        );
    }

    if (
      err instanceof jwt.JsonWebTokenError ||
      err.name === 'JsonWebTokenError'
    ) {
      return res
        .status(401)
        .json(
          createErrorResponse(
            ApiErrorCode.TOKEN_INVALID,
            err.message || 'Invalid token provided'
          )
        );
    }

    return res
      .status(401)
      .json(
        createErrorResponse(
          ApiErrorCode.AUTH_FAILED,
          'Authentication failed due to token issues'
        )
      );
  }

  next(err);
};

// MongoDB Error Handler
export const mongoErrorHandler = (
  err: any,
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (
    err instanceof MongoError ||
    err instanceof MongooseError ||
    (err && (err.name === 'MongoError' || err.name === 'MongooseError'))
  ) {
    logger.error('Database Error:', err);

    if (err.code === 11000) {
      return res
        .status(409)
        .json(
          createErrorResponse(
            ApiErrorCode.RESOURCE_EXISTS,
            'Resource already exists with the provided unique fields'
          )
        );
    }

    if (
      err instanceof MongooseError.ValidationError ||
      err.name === 'ValidationError'
    ) {
      const validationErrors: Record<string, any> = {};

      if (err.errors) {
        Object.keys(err.errors).forEach(field => {
          validationErrors[field] = {
            message: err.errors[field].message,
            kind: err.errors[field].kind,
            path: err.errors[field].path,
            value: err.errors[field].value,
          };
        });
      }

      return res.status(400).json(
        createErrorResponse(ApiErrorCode.VALIDATION_ERROR, {
          message: 'Schema validation failed',
          fields: validationErrors,
        })
      );
    }

    if (err instanceof MongooseError.CastError || err.name === 'CastError') {
      return res.status(400).json(
        createErrorResponse(ApiErrorCode.INVALID_PARAMETERS, {
          message: `Invalid ${err.path}: ${err.value}`,
          field: err.path,
          value: err.value,
        })
      );
    }

    if (
      err instanceof MongooseError.VersionError ||
      err.name === 'VersionError'
    ) {
      return res
        .status(409)
        .json(
          createErrorResponse(
            ApiErrorCode.INVALID_STATE,
            'Document has been modified by another process'
          )
        );
    }

    return res
      .status(500)
      .json(
        createErrorResponse(
          ApiErrorCode.DATABASE_ERROR,
          err.message || 'Database operation failed'
        )
      );
  }

  next(err);
};

// Success response middleware
export const successHandler = (
  result: any,
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!result || result instanceof Error || result instanceof BaseError) {
    next(result);
    return;
  }

  if (result instanceof JsonSuccess) {
    logger.info('Response', result);
    res.status(result.statusCode).json(createSuccessResponse(result.data));
    return;
  }

  if (typeof result === 'object' && result !== null) {
    res.status(200).json(createSuccessResponse(result));
    return;
  }

  if (result !== undefined) {
    res.status(200).json(createSuccessResponse(result));
    return;
  }

  next(result);
};

// Enhanced error handling middleware
export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  logger.error('Error:', err);

  if (err instanceof AuthError) {
    res.status(err.statusCode).json(createErrorResponse(err.code, err.message));
    return;
  }

  if (err instanceof ValidationError) {
    res
      .status(err.statusCode)
      .json(
        createErrorResponse(
          err.code,
          typeof err.message === 'object'
            ? { ...(err.message as object), data: err.data }
            : { message: err.message, data: err.data }
        )
      );
    return;
  }

  if (err instanceof NotFoundError) {
    res.status(err.statusCode).json(createErrorResponse(err.code, err.message));
    return;
  }

  if (err instanceof BadRequestError) {
    res.status(err.statusCode).json(createErrorResponse(err.code, err.message));
    return;
  }

  if (err instanceof ServerError) {
    res.status(err.statusCode).json(createErrorResponse(err.code, err.message));
    return;
  }

  if (err instanceof BaseError) {
    res.status(err.statusCode).json(createErrorResponse(err.code, err.message));
    return;
  }

  if (err instanceof Error) {
    res
      .status(500)
      .json(
        createErrorResponse(
          ApiErrorCode.SERVER_ERROR,
          err.message || 'An unexpected error occurred'
        )
      );
    return;
  }

  res
    .status(500)
    .json(
      createErrorResponse(
        ApiErrorCode.SERVER_ERROR,
        'An unexpected error occurred'
      )
    );
};

export const notFoundHandler = (req: Request, res: Response) => {
  const err = new NotFoundError(`Route not found: ${req.originalUrl}`).toJSON();

  res
    .status(err.statusCode)
    .json(
      createErrorResponse(
        err.code,
        typeof err.message === 'object'
          ? { ...(err.message as object) }
          : { message: err.message }
      )
    );
};
