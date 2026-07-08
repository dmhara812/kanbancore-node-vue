export class AppError extends Error {
  constructor(
    public readonly detail: string,
    public readonly statusCode = 400,
  ) {
    super(detail);
  }
}

export class NotFoundError extends AppError {
  constructor(detail = 'Resource not found') {
    super(detail, 404);
  }
}

export class ConflictError extends AppError {
  constructor(detail = 'Resource already exists') {
    super(detail, 409);
  }
}

export class ForbiddenError extends AppError {
  constructor(detail = 'Forbidden') {
    super(detail, 403);
  }
}

export class BadRequestError extends AppError {
  constructor(detail = 'Bad request') {
    super(detail, 400);
  }
}


export class UnauthorizedError extends AppError {
  constructor(detail = 'Not authenticated') {
    super(detail, 401);
  }
}
