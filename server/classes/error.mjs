export class ApiError {
  constructor(message, status = 400, details = undefined) {
    this.error = message;
    this.status = status;
    if (details !== undefined) this.details = details;
  }
}

export class ValidationError extends ApiError {
  constructor(message, required = undefined) {
    super(message, 400);
    if (required) this.required = required;
  }
}

export class NotFoundError extends ApiError {
  constructor(message = 'Endpoint not found') {
    super(message, 404);
  }
}

export class InternalServerError extends ApiError {
  constructor(details) {
    super('Internal server error', 500, details);
  }
}